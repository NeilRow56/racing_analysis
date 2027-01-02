# Racing Analysis Google Drive delivery

The installed weekly backup remains the local recovery writer. A separate opt-in delivery worker may upload a verified archive after the owner authorises a dedicated private My Drive folder and provider-data storage rights are confirmed. The policy preview in `scripts/backup-drive-policy.mjs` performs no uploads or deletions.

## Authorisation and payload review

1. Create a dedicated Google Cloud project and Desktop OAuth client with Drive API enabled. Request only `drive.file`. Use the system browser with offline access, PKCE, state validation and a loopback redirect. Review consent-screen publishing and testing constraints before unattended use. Store refresh credentials in macOS Keychain, and test that the worker can refresh them in the user launchd session without prompting.
2. Create a private **Racing Analysis Backups** folder through the authorised application. Confirm the exact folder ID and access permissions. Keep folder configuration, credential material and resumable session URLs in private runtime storage.
3. Confirm applicable written provider permission for cloud storage and recovery of raw data and derived evidence. Review archive members, database content, reachable source-bundle history and native companions for credentials and unrelated confidential material. Record evidence privately. A failed review blocks transfer of the affected archive while preserving the local recovery chain.
4. Test against a harmless fixture. Once approved, stream the existing verified archive directly using resumable upload. Verify expected parent, object size and SHA-256 using independent streamed read-back. Retry idempotently by archive digest and slot. Publish an atomic success receipt only after verification.
5. Demonstrate database restoration from the verified remote recovery set in a disposable environment. Verify representative database content and the related source and frozen evidence. Keep the restore receipt distinct from the upload receipt and preserve the exact archive digest in both.

[Google Drive scope reference](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) · [Desktop OAuth reference](https://developers.google.com/identity/protocols/oauth2/native-app) · [Resumable upload reference](https://developers.google.com/workspace/drive/api/guides/manage-uploads)

## Retention and Operational Status

Retain four verified local weekly backups, 12 verified Drive weekly points, 12 verified Drive monthly points and permanent compact research archives. Reuse one remote object where it covers both weekly and monthly retention. Keep the last verified copy at each location, the demonstrated restore point and any unique required evidence. Enable pruning only after a successful local backup, independently verified off-device delivery and a demonstrated independent database restore. Review exact candidates and dependencies before implementing removal.

Report local backup verification, independent off-device delivery and demonstrated database restore separately. Show their latest successful timestamps and the relevant archive identity, alongside pending or failed attempts. Check overall Google storage usage through `about.get` and `storageQuota`. Warn at 75% and escalate at 90%. Flag stale or unavailable quota independently. The homepage reads receipts and does not initiate network operations.

[Google Drive storage quota reference](https://developers.google.com/workspace/drive/api/reference/rest/v3/about)
