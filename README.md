# abuzaid-offline-sync
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Pure serializable outbox with explicit operation IDs and acknowledgements

This is a single-writer, application-managed queue core. Caller must persist snapshots atomically (e.g. IndexedDB transaction), serialize mutations, implement retry policy and ensure server-side idempotency using operation ID. Acknowledgement tombstones prevent local reuse; no automatic pruning. Does not implement cross-tab locking, conflict resolution, network transport or durable storage.

Run npm test (Node.js 20+). No runtime dependencies. Review integration requirements before production use.

## Release status

Serializable, single-writer outbox state transitions for bounded, plain JSON-compatible inputs. The application must enforce storage atomicity, concurrency, retry limits and server-side idempotency. No network transport or multi-tab synchronization.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-offline-sync/releases/download/v1.0.0/abuzaid-offline-sync-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects sparse JSON arrays and normalizes negative zero; tests detached batches and persistence of acknowledgements. Caller still owns storage and server idempotency.

## 1.1.0-beta.1
mergePending(left,right) merges concurrent enqueues when acknowledgement histories are identical. Reject conflicting operation payloads and divergent acknowledgement histories; do not guess server confirmations. acknowledgeBatch(snapshot,ids) validates all IDs before returning an immutable batch result. Only acknowledge verified server receipts. Neither method provides cross-tab locks, persistence or server-side exactly-once semantics. Existing stable API is unchanged.