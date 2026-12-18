# CasaClue native review prototype

The React Native screen runs the same offline estimate as the web workbench. Use `npm install` once, then `npm start` from `mobile/` to generate the model and run a local Expo session. The source copy script always uses the parent branch version. No WebView, external data fetch, storage, real offer, analytics, login or store release. The mobile app is not a production appraisal.

The native CI matrix is opt-in via `CASACLUE_NATIVE_BUILD_CI_ENABLED=true`. It produces an internal Android test APK and unsigned iOS simulator app; no signing or store publishing. The dependency lockfile is retained for review; commit a vetted mobile lockfile, check platform binaries, confirm the tentative bundle identifier, and test the manual entry/exclusion workflow on both platforms before promotion.
