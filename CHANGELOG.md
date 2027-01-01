# Changelog

## [0.3.2](https://github.com/capawesome-team/cordova-live-update/compare/v0.3.1...v0.3.2) (2027-01-01)


### Bug Fixes

* **ios:** support Xcode 27.3 ([#29](https://github.com/capawesome-team/cordova-live-update/issues/29)) ([41fa852](https://github.com/capawesome-team/cordova-live-update/commit/41fa8520f04677ee2e6c00b80af88a8390df8305))

## [0.3.1](https://github.com/capawesome-team/cordova-live-update/compare/v0.3.0...v0.3.1) (2026-12-28)


### Features

* download a file again after a lost connection or a server error ([#25](https://github.com/capawesome-team/cordova-live-update/issues/25)) ([1ae89f3](https://github.com/capawesome-team/cordova-live-update/commit/1ae89f36ec297e285c2bdf1fc475e39026a3846f))

## [0.3.0](https://github.com/capawesome-team/cordova-live-update/compare/v0.2.1...v0.3.0) (2026-12-12)


### ⚠ BREAKING CHANGES

* A rejected call now gives an `Error` object instead of a string. Use `error.message` where your app used the rejected value as a string, and `error.code` to check for a known error.
* `fetchLatestBundle()` no longer returns `artifactType`, `checksum`, `downloadUrl` and `signature` for bundles hosted on Capawesome Cloud. To download such a bundle, call `downloadLatestBundle()` instead of `downloadBundle()`.

### Features

* add `downloadLatestBundle` ([#17](https://github.com/capawesome-team/cordova-live-update/issues/17)) ([eb0be42](https://github.com/capawesome-team/cordova-live-update/commit/eb0be423e46efbcaccdf11cb92a33e532e1c0dca))
* add error codes ([#21](https://github.com/capawesome-team/cordova-live-update/issues/21)) ([a2e054d](https://github.com/capawesome-team/cordova-live-update/commit/a2e054d270614bf10d48eff982c54dcf45ffe842))
* return `customProperties` from `sync` and `channel` from `fetchLatestBundle` ([#19](https://github.com/capawesome-team/cordova-live-update/issues/19)) ([f3556a9](https://github.com/capawesome-team/cordova-live-update/commit/f3556a95315b1f7ac17ebe0c3cb4f42ee7253b3a))


### Bug Fixes

* use the app ID from `setConfig` and ignore a `null` channel ([#20](https://github.com/capawesome-team/cordova-live-update/issues/20)) ([fb7adc0](https://github.com/capawesome-team/cordova-live-update/commit/fb7adc0a93963847fc47d799856b989e927094d2))

## [0.2.1](https://github.com/capawesome-team/cordova-live-update/compare/v0.2.0...v0.2.1) (2026-12-10)


### Bug Fixes

* **android:** use one device ID per installation ([#16](https://github.com/capawesome-team/cordova-live-update/issues/16)) ([c84b04e](https://github.com/capawesome-team/cordova-live-update/commit/c84b04e4eefcf25f08e7b450feb58172d4f7058c))
* **ios:** use a random device ID per installation ([#14](https://github.com/capawesome-team/cordova-live-update/issues/14)) ([c72fda6](https://github.com/capawesome-team/cordova-live-update/commit/c72fda6ebc669213ee5d8dd8488411cf539937ca))

## [0.2.0](https://github.com/capawesome-team/cordova-live-update/compare/v0.1.2...v0.2.0) (2026-11-24)


### ⚠ BREAKING CHANGES

* `sync()` and `fetchLatestBundle()` now reject when the update check fails, for example when the device is offline or the server answers with an error status. Before, a failed check resolved without an update.

### Features

* use the new update check and report failed updates ([#11](https://github.com/capawesome-team/cordova-live-update/issues/11)) ([29053bd](https://github.com/capawesome-team/cordova-live-update/commit/29053bdd4ed6995595644b594b2bd6c5b0e11a69))


### Bug Fixes

* resolve without an update when the update check is answered with status 503 ([#13](https://github.com/capawesome-team/cordova-live-update/issues/13)) ([078535b](https://github.com/capawesome-team/cordova-live-update/commit/078535bb427b36fafa026acb1e6a7177f723fb26))

## [0.1.2](https://github.com/capawesome-team/cordova-live-update/compare/v0.1.1...v0.1.2) (2026-11-19)


### Bug Fixes

* delete temporary download files after the bundle was added or the download failed ([#10](https://github.com/capawesome-team/cordova-live-update/issues/10)) ([2f755ca](https://github.com/capawesome-team/cordova-live-update/commit/2f755ca5b002e71c0cfdc41430c5ab8cf1e705c9))
* **ios:** validate HTTP status, ignore `URLCache` and overwrite leftover files ([#8](https://github.com/capawesome-team/cordova-live-update/issues/8)) ([35d8d37](https://github.com/capawesome-team/cordova-live-update/commit/35d8d3737b7e88b6815c8c2259a114240214ee8b))

## [0.1.1](https://github.com/capawesome-team/cordova-live-update/compare/v0.1.0...v0.1.1) (2026-11-12)


### Features

* **ios:** support Swift Package Manager ([#5](https://github.com/capawesome-team/cordova-live-update/issues/5)) ([66d80d8](https://github.com/capawesome-team/cordova-live-update/commit/66d80d8b5f4871d24a6848f52a07e89e71aac629))

## 0.1.0 (2026-06-02)


### Features

* initial implementation ([#1](https://github.com/capawesome-team/cordova-live-update/issues/1)) ([4077db1](https://github.com/capawesome-team/cordova-live-update/commit/4077db1b767400f43894d81327b93708109fcebb))
