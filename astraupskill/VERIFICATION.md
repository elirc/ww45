# Verification scope

Six runtime cases cover search mapping, owned publication, role and ownership refusals, restore and invalid-state boundaries, missing records, equal-status writes and audit failure propagation. Real permissions and AppError subclasses execute alongside the service. Repository and transaction adapters provide deterministic observations, not a database simulation.

The source snapshot preserves the service inspected for this lesson; production source has no functional change. Full Next routing, authentication, repository SQL, database rollback and concurrent isolation are outside this run. The saved terminal evidence identifies the command and assertion count. Read the tests to distinguish runtime assertions from proposed integration exercises before using this material in a review or claiming end-to-end coverage.

## Astra execution evidence

The captured focused production-source suite executed 6 tests: all passed, zero failed and zero skipped. Read the [captured output](evidence/crud-b06-astra-runtime.log) and [exact command and limits](evidence/results.json). Earlier check records remain preserved in the workspace.
