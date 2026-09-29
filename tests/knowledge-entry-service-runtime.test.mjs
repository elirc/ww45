import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTypeScript } from './helpers/load-typescript.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain=x=>JSON.parse(JSON.stringify(x));
async function setup({status='DRAFT', authorId='editor', missing=false, failAudit=false}={}) {
 const calls=[], tx={token:'transaction'};
 const entry={id:'entry',status,authorId,slug:'retries'};
 const repo={findEditableEntryById:async (...args)=>{calls.push(['find',...args]);return missing?null:entry;},
 searchPublishedEntries:async input=>{calls.push(['search',plain(input)]);return [];},
 updateKnowledgeEntryStatus:async (client,id,next)=>{assert.equal(client,tx);calls.push(['write',id,next]);return {...entry,status:next};},
 mapWorkspaceEntry:e=>e};
 for(const name of ['createKnowledgeEntry','findEntryBySlug','findPublishedEntryBySlug','findWorkspaceEntryById','listWorkspaceEntries','updateKnowledgeEntry','updateKnowledgeEntryCuration'])repo[name]=()=>{throw Error('unexpected '+name);};
 const mod=await loadTypeScript('src/services/knowledgeEntryService.ts',{root,stubs:{
 '@prisma/client':{EntryStatus:{DRAFT:'DRAFT',PUBLISHED:'PUBLISHED',ARCHIVED:'ARCHIVED'}},
 '@/lib/db':{db:{$transaction:async fn=>{calls.push(['tx']);return fn(tx);}}},
 '@/repositories/knowledgeEntryRepository':repo,
 '@/repositories/auditLogRepository':{createAuditLog:async(client,input)=>{assert.equal(client,tx);calls.push(['audit',plain(input)]);if(failAudit)throw Error('audit failed');}},
 '@/repositories/tagRepository':{upsertTagsByNames:()=>{throw Error('unexpected tags');}}
 }});
 return {mod,calls};
}
const editor={id:'editor',role:'EDITOR'};
test('search forwards every filter and pagination field',async()=>{
 const {mod,calls}=await setup();await mod.searchKnowledgeBase({q:'retry',tags:['node'],featuredOnly:true,page:2,pageSize:10});
 assert.deepEqual(calls,[['search',{query:'retry',tagSlugs:['node'],featuredOnly:true,page:2,pageSize:10}]]);
});
test('owned draft publishes with one transaction client and exact audit metadata',async()=>{
 const {mod,calls}=await setup();const result=await mod.changeEntryStatus(editor,'entry','PUBLISHED');
 assert.equal(result.status,'PUBLISHED');assert.deepEqual(calls,[['find','editor','EDITOR','entry'],['tx'],['write','entry','PUBLISHED'],['audit',{action:'knowledgeEntry.statusChanged',targetType:'knowledgeEntry',targetId:'entry',entryId:'entry',actorId:'editor',metadata:{previousStatus:'DRAFT',nextStatus:'PUBLISHED'}}]]);
});
test('real ownership and roles deny foreign editor and viewer before transaction',async()=>{
 for(const actor of [{id:'foreign',role:'EDITOR'},{id:'editor',role:'VIEWER'}]){
  const {mod,calls}=await setup();await assert.rejects(mod.changeEntryStatus(actor,'entry','PUBLISHED'),e=>e.statusCode===403&&e.code==='FORBIDDEN');assert.deepEqual(calls.map(c=>c[0]),['find']);
 }
});
test('restore requires admin; published to draft is invalid even for admin; missing is404',async()=>{
 let h=await setup({status:'ARCHIVED'});await assert.rejects(h.mod.changeEntryStatus(editor,'entry','DRAFT'),e=>e.statusCode===403);assert.equal(h.calls.length,1);
 h=await setup({status:'ARCHIVED'});assert.equal((await h.mod.changeEntryStatus({id:'admin',role:'ADMIN'},'entry','DRAFT')).status,'DRAFT');
 h=await setup({status:'PUBLISHED'});await assert.rejects(h.mod.changeEntryStatus({id:'admin',role:'ADMIN'},'entry','DRAFT'),e=>e.statusCode===409&&e.code==='CONFLICT');assert.equal(h.calls.length,1);
 h=await setup({missing:true});await assert.rejects(h.mod.changeEntryStatus(editor,'entry','PUBLISHED'),e=>e.statusCode===404&&e.code==='NOT_FOUND');assert.equal(h.calls.length,1);
});
test('same-status request is accepted and still writes and audits',async()=>{
 const {mod,calls}=await setup();await mod.changeEntryStatus(editor,'entry','DRAFT');assert.deepEqual(calls.map(c=>c[0]),['find','tx','write','audit']);assert.equal(calls[3][1].metadata.previousStatus,calls[3][1].metadata.nextStatus);
});
test('audit failure propagates after adapter write; this harness cannot prove rollback',async()=>{
 const {mod,calls}=await setup({failAudit:true});await assert.rejects(mod.changeEntryStatus(editor,'entry','PUBLISHED'),/audit failed/);assert.deepEqual(calls.map(c=>c[0]),['find','tx','write','audit']);
});
