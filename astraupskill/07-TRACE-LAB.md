# Inject a late failure

Enable failAudit in the fixture and request DRAFT to PUBLISHED as the owner. Stop at each recorded operation. The service first reads, then enters the transaction adapter, then invokes the status write, then invokes audit. The audit adapter throws audit failed, and the service promise rejects.

Write two separate observations: the write adapter was invoked, and the caller received an error. Neither observation says whether a real database transaction committed. The fake transaction simply calls its callback. For a follow-up integration exercise, seed a draft in a test database, force audit persistence failure, and query both tables after rejection. That experiment would address rollback without changing what this portable trace claims.
