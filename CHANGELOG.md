## 1.1.0-beta.1

- Add guarded concurrent pending merge and atomic in-memory acknowledgement batch.

# Changelog

## 1.0.0
First scoped stable Node.js API release. No functional changes from qualified alpha.3. Serializable, single-writer outbox state transitions for bounded, plain JSON-compatible inputs. The application must enforce storage atomicity, concurrency, retry limits and server-side idempotency. No network transport or multi-tab synchronization.

## 0.1.0-alpha.3
Rejects sparse JSON arrays and normalizes negative zero; tests detached batches and persistence of acknowledgements. Caller still owns storage and server idempotency.

## 0.1.0-alpha.2
Initial public preview.
