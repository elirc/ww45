# Trace an owned draft publication

The fixture starts with entry id entry, author editor and status DRAFT. The actor has id editor and role EDITOR. Predict the successful call sequence before reading the test: find, transaction, write, audit. The write receives entry and PUBLISHED. Audit uses knowledgeEntry.statusChanged and includes DRAFT and PUBLISHED in metadata.

The test checks the complete metadata and object identity of the transaction passed to both writes. Change only the actor id to foreign and predict the new sequence: find, followed by FORBIDDEN403, with no transaction. This paired example teaches authorization before mutation while avoiding a fake permission helper that would silently allow every caller. Production code is preserved for comparison.
