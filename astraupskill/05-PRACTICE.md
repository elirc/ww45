# Predict, modify, explain

First draw a table for DRAFT, PUBLISHED and ARCHIVED against each destination, then add actor columns for owner EDITOR, foreign EDITOR and ADMIN. Mark where lifecycle validation runs before authorization. Predict the error for an unauthorized caller requesting PUBLISHED to DRAFT.

Next extend the lab with ARCHIVED to ARCHIVED for the owning editor. Decide whether the current helper permits it and whether an audit should still occur. Do not read the answer chapter until you have written the expected sequence.

Finally propose a database-backed stale-update experiment using two callers. Describe the synchronization point and expected persisted audit records. Keep this proposal separate from the existing adapter tests, which cannot establish concurrent commit behavior.
