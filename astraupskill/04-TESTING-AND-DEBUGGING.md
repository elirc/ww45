# Debug at the service boundary

Run node --experimental-vm-modules --test tests/knowledge-entry-service-runtime.test.mjs from the project root. The loader evaluates the real TypeScript service, permissions and error classes. Prisma enum values and database-facing repositories are adapters; no server, generated client or database connection is required.

When a refusal test fails, inspect error.statusCode and error.code before altering fixtures. A generic Error is not equivalent to the domain error. When ordering fails, inspect the recorded calls before claiming persistence corruption. The audit-failure case proves rejection after the write adapter was called; the adapter cannot demonstrate rollback. A real database integration test remains necessary to validate atomic persistence and race behavior.
