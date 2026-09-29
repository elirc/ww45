# Map the publishing path

changeEntryStatus loads through findEditableEntryById using actor id, role and entry id. Missing data becomes NotFoundError. isValidStatusTransition runs next; canTransitionEntry then applies ownership and role requirements. Only after both checks does db.$transaction receive its callback.

Inside that callback, updateKnowledgeEntryStatus and createAuditLog receive the same transaction object. Audit metadata records previousStatus and nextStatus, and mapWorkspaceEntry prepares the return value. Follow src/lib/auth/permissions.ts to see the actual matrix and src/lib/errors.ts for statusCode and code. The runtime imports both files. Search is a separate mapping path: q becomes query, tags becomes tagSlugs, and pagination and featuredOnly pass through to searchPublishedEntries.
