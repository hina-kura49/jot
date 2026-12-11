# macOS signing and notarization

Release builds of Jot for macOS are **ad-hoc signed** until the repository has the secrets below. Once
they are set, the release workflow signs Jot.app with a Developer ID (hardened runtime), notarizes and
staples it, and does the same for the DMG. Linux builds are not affected.

## Secrets (Settings > Secrets and variables > Actions)

| Secret | What it is |
| --- | --- |
| `MACOS_CERT_P12_BASE64` | *Developer ID Application* certificate and private key (.p12), base64-encoded |
| `MACOS_CERT_PASSWORD` | Password of the .p12 |
| `KEYCHAIN_PASSWORD` | Any random string for the temporary keychain on the runner |
| `NOTARY_KEY_ID` | App Store Connect API key ID |
| `NOTARY_ISSUER_ID` | App Store Connect issuer ID |
| `NOTARY_KEY_P8_BASE64` | `AuthKey_<id>.p8`, base64-encoded |

Without the signing secrets every signing step is skipped. Without the `NOTARY_*` secrets the app is
signed but not notarized.

## What the workflow does

1. `scripts/signing/import-cert.sh` imports the certificate into a temporary keychain and exports
   `SIGN_IDENTITY`.
2. `tauri build` gets `APPLE_SIGNING_IDENTITY` (and `APPLE_API_KEY`, `APPLE_API_ISSUER`,
   `APPLE_API_KEY_PATH` for notarization). Tauri signs the app with `hardenedRuntime: true` and a secure
   timestamp, then notarizes and staples Jot.app.
3. `scripts/make-dmg.sh` wraps the stapled Jot.app in the DMG (layout from `bundle.macOS.dmg`).
4. The DMG is signed with `codesign --timestamp`, notarized with `scripts/signing/notarize.sh`
   (`xcrun notarytool submit --wait`) and stapled. `spctl -a -vv` must report
   `source=Notarized Developer ID` for both the app and the DMG.

No entitlements are needed: Jot uses only the WebView, files the user picks, and global shortcuts.

## Checking a release

```sh
spctl -a -vv -t exec /Applications/Jot.app                               # source=Notarized Developer ID
xcrun stapler validate /Applications/Jot.app
spctl -a -vv -t open --context context:primary-signature Jot-macos-universal.dmg
```
