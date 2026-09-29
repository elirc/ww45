# Knowledge publishing workshop

Use [knowledgeEntryService](../src/services/knowledgeEntryService.ts) and its real permission helpers to study CRUD lifecycle rules. The [six-case runtime lab](../tests/knowledge-entry-service-runtime.test.mjs) runs without installing the application. Production source is unchanged: the improvement is an executable workshop with explicit evidence.

Begin by predicting which editor may publish a draft. Then compare ordinary publishing with restoring archived content, and inspect what happens when the requested status is already current. Practice uses a decision table, call tracing, failure injection and a review exercise. Separate service behavior from database guarantees: repository adapters record writes, while the transaction adapter does not emulate rollback, isolation or concurrent readers.
