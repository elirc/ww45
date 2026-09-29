# Compare the reasoning

PUBLISHED to DRAFT yields CONFLICT409 before the authorization helper runs. ARCHIVED to ARCHIVED is allowed for the owning EDITOR because equal statuses are valid and the admin-only condition applies specifically to ARCHIVED to DRAFT. The service still writes and audits that equal-status request.

A sound review notices that both persistence calls share a transaction client, but the entry read precedes the transaction. To investigate stale writes, pause two real requests after their initial reads and inspect the final row and audit records after both finish. Consider conditional updates or isolation only after defining the desired contract. Do not label the current runtime evidence a database concurrency test or a rollback proof.
