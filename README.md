# abuzaid-offline-sync
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Pure serializable outbox with explicit operation IDs and acknowledgements

This is a single-writer, application-managed queue core. Caller must persist snapshots atomically (e.g. IndexedDB transaction), serialize mutations, implement retry policy and ensure server-side idempotency using operation ID. Acknowledgement tombstones prevent local reuse; no automatic pruning in this alpha. Does not implement cross-tab locking, conflict resolution, network transport or durable storage.

Run npm test (Node.js 20+). No runtime dependencies. Review documentation, licenses, security and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects sparse JSON arrays and normalizes negative zero; tests detached batches and persistence of acknowledgements. Caller still owns storage and server idempotency.
