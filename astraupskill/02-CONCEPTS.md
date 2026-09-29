# Ownership, lifecycle and repeat requests

An EDITOR can edit their own entry; ADMIN can edit any entry. That rule alone is insufficient to restore content: ARCHIVED to DRAFT additionally requires ADMIN. PUBLISHED to DRAFT is not in the transition matrix, even for ADMIN. Explain why role privilege and valid state transitions are separate checks.

The real matrix accepts equal states. Consequently an owned DRAFT to DRAFT request still enters the transaction, writes and audits. Equal-state acceptance is not a no-op contract here. Before changing this behavior, discuss whether callers expect repeated audit records. The current pre-read occurs before the transaction callback, so transaction membership alone does not establish protection against stale state.
