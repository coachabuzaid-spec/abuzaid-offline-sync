# abuzaid-offline-sync
Coach Abuzaid Open Source Labs — private engineering alpha. Not released.

Pure serializable outbox with explicit operation IDs and acknowledgements

This is a single-writer, application-managed queue core. Caller must persist snapshots atomically (e.g. IndexedDB transaction), serialize mutations, implement retry policy and ensure server-side idempotency using operation ID. Acknowledgement tombstones prevent local reuse; no automatic pruning in this alpha. Does not implement cross-tab locking, conflict resolution, network transport or durable storage.

Run npm test (Node.js 20+). No runtime dependencies. Review documentation, licenses, security and test coverage before publication.
