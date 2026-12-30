# Changelog


## v0.3.2

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.3.1...v0.3.2)

### 🩹 Fixes

- **module:** Add JSON import attribute ([5b9dfbe](https://github.com/Yizack/nuxt-webhook-validators/commit/5b9dfbe))
- **signatures:** Verify signatures cryptographically ([50da705](https://github.com/Yizack/nuxt-webhook-validators/commit/50da705))
- Accept any signature while a webhook secret is rotating ([#25](https://github.com/Yizack/nuxt-webhook-validators/pull/25))

### 🏡 Chore

- **module:** Expose package version meta ([f8a32e9](https://github.com/Yizack/nuxt-webhook-validators/commit/f8a32e9))
- Reorder peer dependencies ([77aae83](https://github.com/Yizack/nuxt-webhook-validators/commit/77aae83))

### ❤️ Contributors

- Chryui <chryuico@gmail.com>
- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.3.1

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.3.0...v0.3.1)

### 🩹 Fixes

- **webhooks:** Add server-variant body readers for nitro 2 and newer request events ([75ce116](https://github.com/Yizack/nuxt-webhook-validators/commit/75ce116))
- **validators:** Implicitly import $fetch ([9694e39](https://github.com/Yizack/nuxt-webhook-validators/commit/9694e39))
- Make h3 a peer dependency ([10c7427](https://github.com/Yizack/nuxt-webhook-validators/commit/10c7427))

### 📖 Documentation

- **mailchannels:** Update signature docs URL ([b7a5543](https://github.com/Yizack/nuxt-webhook-validators/commit/b7a5543))

### 🏡 Chore

- **nuxt:** Migrate playground to use `nuxt/server` ([0cbc8dc](https://github.com/Yizack/nuxt-webhook-validators/commit/0cbc8dc))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.3.0

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.12...v0.3.0)

### 🚀 Enhancements

- ⚠️  Move to `nuxt/server` for Nuxt 5 compatibility ([fae3e1d](https://github.com/Yizack/nuxt-webhook-validators/commit/fae3e1d))

### 🩹 Fixes

- **kick:** Fetch public key from API ([#24](https://github.com/Yizack/nuxt-webhook-validators/pull/24))
- **mailchannels:** Match signature parameters ([818e4fd](https://github.com/Yizack/nuxt-webhook-validators/commit/818e4fd))

### 📖 Documentation

- Format README ([21581db](https://github.com/Yizack/nuxt-webhook-validators/commit/21581db))

### 🏡 Chore

- Update all deps ([f323ee9](https://github.com/Yizack/nuxt-webhook-validators/commit/f323ee9))

### 🤖 CI

- Upgrade pnpm setup action to v3 ([e6a62ca](https://github.com/Yizack/nuxt-webhook-validators/commit/e6a62ca))

#### ⚠️ Breaking Changes

- ⚠️  Move to `nuxt/server` for Nuxt 5 compatibility ([fae3e1d](https://github.com/Yizack/nuxt-webhook-validators/commit/fae3e1d))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))
- Ahmed Rangel ([@ahmedrangel](https://github.com/ahmedrangel))

## v0.2.12

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.11...v0.2.12)

### 🚀 Enhancements

- Add Docusign webhook validator ([#23](https://github.com/Yizack/nuxt-webhook-validators/pull/23))

### 🏡 Chore

- **config:** Add flexible webhook config validation ([3ef54fb](https://github.com/Yizack/nuxt-webhook-validators/commit/3ef54fb))
- **playground:** Remove placeholder webhook runtimeConfig ([a953eea](https://github.com/Yizack/nuxt-webhook-validators/commit/a953eea))
- Update all deps ([e164128](https://github.com/Yizack/nuxt-webhook-validators/commit/e164128))

### 🤖 CI

- Drop corepack, migrate to `pnpm/setup@v2` ([2b6a4ee](https://github.com/Yizack/nuxt-webhook-validators/commit/2b6a4ee))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))
- Ahmed Rangel ([@ahmedrangel](https://github.com/ahmedrangel))

## v0.2.11

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.10...v0.2.11)

### 🚀 Enhancements

- Add Mux webhook validator ([#22](https://github.com/Yizack/nuxt-webhook-validators/pull/22))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.10

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.9...v0.2.10)

### 🚀 Enhancements

- Add Vercel webhook validator ([#18](https://github.com/Yizack/nuxt-webhook-validators/pull/18))
- Add Netlify webhook validator ([#20](https://github.com/Yizack/nuxt-webhook-validators/pull/20))
- Add Cal.com webhook validator ([#21](https://github.com/Yizack/nuxt-webhook-validators/pull/21))

### 💅 Refactors

- **utils:** Split helpers into modular utility files ([fbffe49](https://github.com/Yizack/nuxt-webhook-validators/commit/fbffe49))

### 📖 Documentation

- **readme:** Fix formatting ([7597a66](https://github.com/Yizack/nuxt-webhook-validators/commit/7597a66))

### 🏡 Chore

- **playground:** Use post method for bitbucket endpoint ([#19](https://github.com/Yizack/nuxt-webhook-validators/pull/19))
- Add compatibilityDate to playground and test fixture ([e96ff79](https://github.com/Yizack/nuxt-webhook-validators/commit/e96ff79))

### ✅ Tests

- **simulations:** Support provider param in svix simulator ([e237ddd](https://github.com/Yizack/nuxt-webhook-validators/commit/e237ddd))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.9

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.8...v0.2.9)

### 🚀 Enhancements

- Add Bitbucket webhook validator ([#17](https://github.com/Yizack/nuxt-webhook-validators/pull/17))

### 🏡 Chore

- Update all deps ([0090079](https://github.com/Yizack/nuxt-webhook-validators/commit/0090079))

### 🤖 CI

- **release:** Automate github release ([43f3301](https://github.com/Yizack/nuxt-webhook-validators/commit/43f3301))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.8

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.7...v0.2.8)

### 🏡 Chore

- Remove NuxtHub webhook validator ([#16](https://github.com/Yizack/nuxt-webhook-validators/pull/16))
- Update all deps ([5578974](https://github.com/Yizack/nuxt-webhook-validators/commit/5578974))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.7

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.6...v0.2.7)

### 🩹 Fixes

- Request body reusability ([#15](https://github.com/Yizack/nuxt-webhook-validators/pull/15))

### 💅 Refactors

- Error handling to use `status`instead of `statusCode` ([d8db183](https://github.com/Yizack/nuxt-webhook-validators/commit/d8db183))

### 🏡 Chore

- Update nuxt and all deps ([e81ceeb](https://github.com/Yizack/nuxt-webhook-validators/commit/e81ceeb))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.6

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.5...v0.2.6)

### 🚀 Enhancements

- Add Slack webhook validator ([5e78215](https://github.com/Yizack/nuxt-webhook-validators/commit/5e78215))

### 🏡 Chore

- Update nuxt to version `4.2.2` ([8b4fb48](https://github.com/Yizack/nuxt-webhook-validators/commit/8b4fb48))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.5

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.4...v0.2.5)

### 🚀 Enhancements

- Add brevo webhook validator ([6fca667](https://github.com/Yizack/nuxt-webhook-validators/commit/6fca667))

### ✅ Tests

- **paypal:** Add fake credentials ([ac4e624](https://github.com/Yizack/nuxt-webhook-validators/commit/ac4e624))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.4

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.3...v0.2.4)

### 🏡 Chore

- **playground:** Add twitch webhook callback verification ([#13](https://github.com/Yizack/nuxt-webhook-validators/pull/13))
- Adjust package scripts ([698200f](https://github.com/Yizack/nuxt-webhook-validators/commit/698200f))

### 🤖 CI

- Update to latest checkout and node actions ([bab0dde](https://github.com/Yizack/nuxt-webhook-validators/commit/bab0dde))
- Use npm trusted publishing ([eaf6f0b](https://github.com/Yizack/nuxt-webhook-validators/commit/eaf6f0b))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))
- Ahmed Rangel ([@ahmedrangel](https://github.com/ahmedrangel))

## v0.2.3

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.2...v0.2.3)

### 🩹 Fixes

- **types:** Handle undefined cases ([b9359ed](https://github.com/Yizack/nuxt-webhook-validators/commit/b9359ed))

### 🏡 Chore

- Move pnpm .npmrc settings to pnpm-workspace.yaml ([d95adfc](https://github.com/Yizack/nuxt-webhook-validators/commit/d95adfc))
- Update to nuxt v4 ([a27f487](https://github.com/Yizack/nuxt-webhook-validators/commit/a27f487))

### 🤖 CI

- Update autofix-ci ([aea8a63](https://github.com/Yizack/nuxt-webhook-validators/commit/aea8a63))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.2

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.1...v0.2.2)

### 🏡 Chore

- Update nuxt and deps ([e096b8c](https://github.com/Yizack/nuxt-webhook-validators/commit/e096b8c))
- **lint:** Disable consistent-type-specifier-style rule ([7c96f76](https://github.com/Yizack/nuxt-webhook-validators/commit/7c96f76))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.1

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.2.0...v0.2.1)

### 🚀 Enhancements

- Add fourthwall webhook validator ([#12](https://github.com/Yizack/nuxt-webhook-validators/pull/12))

### 📖 Documentation

- Fix nuxt logo in badges ([a380ddb](https://github.com/Yizack/nuxt-webhook-validators/commit/a380ddb))

### 🤖 CI

- Replace pnpm action with corepack ([ed8cd7b](https://github.com/Yizack/nuxt-webhook-validators/commit/ed8cd7b))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.2.0

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.11...v0.2.0)

### 📦 Build

- ⚠️  Remove `.cjs` and update module builder + deps ([1ab6932](https://github.com/Yizack/nuxt-webhook-validators/commit/1ab6932))

#### ⚠️ Breaking Changes

- ⚠️  Remove `.cjs` and update module builder + deps ([1ab6932](https://github.com/Yizack/nuxt-webhook-validators/commit/1ab6932))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.1.11

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.10...v0.1.11)

### 🚀 Enhancements

- Add mailchannels validator ([#11](https://github.com/Yizack/nuxt-webhook-validators/pull/11))

### 🏡 Chore

- **nuxt:** Use sha256 utils helper ([1298799](https://github.com/Yizack/nuxt-webhook-validators/commit/1298799))
- **test:** Add missing await ([c97ef20](https://github.com/Yizack/nuxt-webhook-validators/commit/c97ef20))

### ✅ Tests

- Iterate simulation events + generate key pairs before testing ([7373ea9](https://github.com/Yizack/nuxt-webhook-validators/commit/7373ea9))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.1.10

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.9...v0.1.10)

### 🚀 Enhancements

- Add shopify webhook validator ([#10](https://github.com/Yizack/nuxt-webhook-validators/pull/10))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.1.9

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.8...v0.1.9)

### 🩹 Fixes

- **resend:** Provide context to ensure configuration ([679b927](https://github.com/Yizack/nuxt-webhook-validators/commit/679b927))

### 🏡 Chore

- Throw config errors using `createError` ([5b7c224](https://github.com/Yizack/nuxt-webhook-validators/commit/5b7c224))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.8

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.7...v0.1.8)

### 🚀 Enhancements

- Add svix webhook validator ([#8](https://github.com/Yizack/nuxt-webhook-validators/pull/8))
- Add resend webhook validator ([#9](https://github.com/Yizack/nuxt-webhook-validators/pull/9))

### 💅 Refactors

- Rename `isValidNuxthubWebhook` to `isValidNuxtHubWebhook` ([fa7243b](https://github.com/Yizack/nuxt-webhook-validators/commit/fa7243b))
- Simplify function reference for deprecated exports ([fd4de48](https://github.com/Yizack/nuxt-webhook-validators/commit/fd4de48))

### 🏡 Chore

- Support strip all pem headers just in case ([bc79c7f](https://github.com/Yizack/nuxt-webhook-validators/commit/bc79c7f))

### ✅ Tests

- **kick:** Add missing buffer import ([c7ed444](https://github.com/Yizack/nuxt-webhook-validators/commit/c7ed444))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](https://github.com/Yizack))

## v0.1.7

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.6...v0.1.7)

### 🚀 Enhancements

- Add kick webhook validator ([#7](https://github.com/Yizack/nuxt-webhook-validators/pull/7))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.6

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.5...v0.1.6)

### 🚀 Enhancements

- Add gitlab webhook validator ([#6](https://github.com/Yizack/nuxt-webhook-validators/pull/6))

### 🤖 CI

- Temporal fix corepack keyid ([13e28c8](https://github.com/Yizack/nuxt-webhook-validators/commit/13e28c8))

### ❤️ Contributors

- Emmanuel Salomon ([@ManUtopiK](http://github.com/ManUtopiK))
- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.5

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.4...v0.1.5)

### 💅 Refactors

- Rename `isValidGithubWebhook` to `isValidGitHubWebhook` ([#5](https://github.com/Yizack/nuxt-webhook-validators/pull/5))

### 📖 Documentation

- Fix typo in composable name ([#4](https://github.com/Yizack/nuxt-webhook-validators/pull/4))

### 🏡 Chore

- Update dependencies ([c14fa0b](https://github.com/Yizack/nuxt-webhook-validators/commit/c14fa0b))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))
- Daniel Roe ([@danielroe](http://github.com/danielroe))

## v0.1.4

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.3...v0.1.4)

### 💅 Refactors

- Return provider config after ensuring it ([a0a6e4c](https://github.com/Yizack/nuxt-webhook-validators/commit/a0a6e4c))

### 🏡 Chore

- Update deps ([8710d2b](https://github.com/Yizack/nuxt-webhook-validators/commit/8710d2b))
- Update deps ([6e30670](https://github.com/Yizack/nuxt-webhook-validators/commit/6e30670))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.3

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.2...v0.1.3)

### 🚀 Enhancements

- Add polar.sh webhook validator ([#3](https://github.com/Yizack/nuxt-webhook-validators/pull/3))

### 💅 Refactors

- Ensure missing configuration error ([c2c15f1](https://github.com/Yizack/nuxt-webhook-validators/commit/c2c15f1))

### ❤️ Contributors

- Ahmed Rangel ([@ahmedrangel](http://github.com/ahmedrangel))
- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.2

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Add Hygraph webhook validator ([#2](https://github.com/Yizack/nuxt-webhook-validators/pull/2))

### 📖 Documentation

- Use `GitHub` as example ([61b1e4a](https://github.com/Yizack/nuxt-webhook-validators/commit/61b1e4a))

### 🏡 Chore

- Update dependencies ([8f4f788](https://github.com/Yizack/nuxt-webhook-validators/commit/8f4f788))

### ❤️ Contributors

- Wayne Gibson ([@waynegibson](http://github.com/waynegibson))
- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.1

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.1.0...v0.1.1)

### 🚀 Enhancements

- Add `Dropbox` webhook validator ([46629f3](https://github.com/Yizack/nuxt-webhook-validators/commit/46629f3))

### 💅 Refactors

- Rename algorithm constants ([a9b3cbc](https://github.com/Yizack/nuxt-webhook-validators/commit/a9b3cbc))
- Remove `ohash` dependency and use `webcrypto` for `NuxtHub` validation ([8180f1c](https://github.com/Yizack/nuxt-webhook-validators/commit/8180f1c))

### 📖 Documentation

- Add missing Meta validator ([1f109b5](https://github.com/Yizack/nuxt-webhook-validators/commit/1f109b5))
- Use new `nuxi module add` command in installation ([62020b5](https://github.com/Yizack/nuxt-webhook-validators/commit/62020b5))

### 🏡 Chore

- Direct import validators ([dd0a4da](https://github.com/Yizack/nuxt-webhook-validators/commit/dd0a4da))
- Update dependencies ([ad8f227](https://github.com/Yizack/nuxt-webhook-validators/commit/ad8f227))
- Update devtools ([a939eb4](https://github.com/Yizack/nuxt-webhook-validators/commit/a939eb4))
- **types:** Reference `webcrypto.Algorithm` type ([e20f6c8](https://github.com/Yizack/nuxt-webhook-validators/commit/e20f6c8))
- Add missing buffer import ([9b909e3](https://github.com/Yizack/nuxt-webhook-validators/commit/9b909e3))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.1.0

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.6...v0.1.0)

### 🚀 Enhancements

- Add `Meta` webhook validator ([84b2a91](https://github.com/Yizack/nuxt-webhook-validators/commit/84b2a91))

### 💅 Refactors

- Simplify signature compute and verify ([1d4d3f3](https://github.com/Yizack/nuxt-webhook-validators/commit/1d4d3f3))

### 🏡 Chore

- Update dependencies ([2092724](https://github.com/Yizack/nuxt-webhook-validators/commit/2092724))
- Lint ignore empty module options interface ([f89c0bc](https://github.com/Yizack/nuxt-webhook-validators/commit/f89c0bc))
- Update eslint ([074fe4d](https://github.com/Yizack/nuxt-webhook-validators/commit/074fe4d))
- Fix npm repo property ([c57e978](https://github.com/Yizack/nuxt-webhook-validators/commit/c57e978))
- Update dependencies ([4ea7961](https://github.com/Yizack/nuxt-webhook-validators/commit/4ea7961))

### ✅ Tests

- Stub paypal response ([d332e04](https://github.com/Yizack/nuxt-webhook-validators/commit/d332e04))
- Import from e2e, nuxt 4 compat ([3a252d4](https://github.com/Yizack/nuxt-webhook-validators/commit/3a252d4))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.0.6

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- Add `Heroku` webhook validator ([ccad636](https://github.com/Yizack/nuxt-webhook-validators/commit/ccad636))

### 📖 Documentation

- Add jsdoc `@see` and remove `@async` tag ([c940cf4](https://github.com/Yizack/nuxt-webhook-validators/commit/c940cf4))

### 🏡 Chore

- Updates ([47e5dbf](https://github.com/Yizack/nuxt-webhook-validators/commit/47e5dbf))

### ✅ Tests

- Import nuxt config webhook secrets from fixture ([474a8be](https://github.com/Yizack/nuxt-webhook-validators/commit/474a8be))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.0.5

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.4...v0.0.5)

### 🚀 Enhancements

- Add `Discord` webhook validator ([#1](https://github.com/Yizack/nuxt-webhook-validators/pull/1))

### 🏡 Chore

- Update dependencies ([e52e404](https://github.com/Yizack/nuxt-webhook-validators/commit/e52e404))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))
- Ahmed Rangel ([@ahmedrangel](http://github.com/ahmedrangel))

## v0.0.4

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.3...v0.0.4)

### 🚀 Enhancements

- Add `nuxthub` webhook validator ([fbe5945](https://github.com/Yizack/nuxt-webhook-validators/commit/fbe5945))

### 📖 Documentation

- Updates ([4a51084](https://github.com/Yizack/nuxt-webhook-validators/commit/4a51084))
- Add nuxt modules badge ([6f39479](https://github.com/Yizack/nuxt-webhook-validators/commit/6f39479))

### 🏡 Chore

- Add helpers ([406cecd](https://github.com/Yizack/nuxt-webhook-validators/commit/406cecd))
- Import helpers ([01e4ff5](https://github.com/Yizack/nuxt-webhook-validators/commit/01e4ff5))
- Update ci code ([cb1d472](https://github.com/Yizack/nuxt-webhook-validators/commit/cb1d472))
- Remove api routes from fixtures, use playground as server dir ([5b60e59](https://github.com/Yizack/nuxt-webhook-validators/commit/5b60e59))
- Capitalize some names ([d9e1c1a](https://github.com/Yizack/nuxt-webhook-validators/commit/d9e1c1a))

### ✅ Tests

- Simulate webhook events in one server start ([2c93261](https://github.com/Yizack/nuxt-webhook-validators/commit/2c93261))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.0.3

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.2...v0.0.3)

### 🚀 Enhancements

- Add Stripe webhook validator ([6a0b494](https://github.com/Yizack/nuxt-webhook-validators/commit/6a0b494))

### 📖 Documentation

- Add more readme info ([e1be01b](https://github.com/Yizack/nuxt-webhook-validators/commit/e1be01b))
- Consistent `createError` ([c0bcac1](https://github.com/Yizack/nuxt-webhook-validators/commit/c0bcac1))

### 🏡 Chore

- Ci actions ([8bcdb41](https://github.com/Yizack/nuxt-webhook-validators/commit/8bcdb41))
- Add update configs ([3da2b98](https://github.com/Yizack/nuxt-webhook-validators/commit/3da2b98))
- Move playground into workspace ([2d0c343](https://github.com/Yizack/nuxt-webhook-validators/commit/2d0c343))
- Regenerate lock ([d083fdc](https://github.com/Yizack/nuxt-webhook-validators/commit/d083fdc))
- Update deps ([4a37a4e](https://github.com/Yizack/nuxt-webhook-validators/commit/4a37a4e))
- Use recommended `statusCode` and `statusMessage` on playground error ([a49152a](https://github.com/Yizack/nuxt-webhook-validators/commit/a49152a))
- Fix wrong test name ([0140183](https://github.com/Yizack/nuxt-webhook-validators/commit/0140183))
- Update vue-tsc ([08ea51b](https://github.com/Yizack/nuxt-webhook-validators/commit/08ea51b))
- Use getRequestHeaders instead of alias ([d3c670c](https://github.com/Yizack/nuxt-webhook-validators/commit/d3c670c))
- Move constants outside function ([b018b78](https://github.com/Yizack/nuxt-webhook-validators/commit/b018b78))

### ✅ Tests

- Add basic test ([3febbec](https://github.com/Yizack/nuxt-webhook-validators/commit/3febbec))
- Fix basic test ([687a364](https://github.com/Yizack/nuxt-webhook-validators/commit/687a364))
- Add some tests ([fff9828](https://github.com/Yizack/nuxt-webhook-validators/commit/fff9828))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.0.2

[compare changes](https://github.com/Yizack/nuxt-webhook-validators/compare/v0.0.1...v0.0.2)

### 🚀 Enhancements

- Add webhook validator for GitHub ([bee0536](https://github.com/Yizack/nuxt-webhook-validators/commit/bee0536))

### 📖 Documentation

- Add GitHub validator info ([51a7dbc](https://github.com/Yizack/nuxt-webhook-validators/commit/51a7dbc))
- Update readme ([4140e32](https://github.com/Yizack/nuxt-webhook-validators/commit/4140e32))

### 🏡 Chore

- Add banner ([d1745c6](https://github.com/Yizack/nuxt-webhook-validators/commit/d1745c6))
- Add webhook validator for GitHub ([13a868d](https://github.com/Yizack/nuxt-webhook-validators/commit/13a868d))
- Set status as unauthorized ([ca19a30](https://github.com/Yizack/nuxt-webhook-validators/commit/ca19a30))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

## v0.0.1


### 💅 Refactors

- Lib name approach ([249734e](https://github.com/Yizack/nuxt-webhook-validators/commit/249734e))

### 📖 Documentation

- Add module info ([4f1243f](https://github.com/Yizack/nuxt-webhook-validators/commit/4f1243f))

### 🏡 Chore

- Init ([687e60c](https://github.com/Yizack/nuxt-webhook-validators/commit/687e60c))
- Add supported webhook validators head ([672be15](https://github.com/Yizack/nuxt-webhook-validators/commit/672be15))
- Remove unused dep ([7c2d2d8](https://github.com/Yizack/nuxt-webhook-validators/commit/7c2d2d8))
- **release:** V1.0.1 ([980371e](https://github.com/Yizack/nuxt-webhook-validators/commit/980371e))
- Import node:crypto and node:buffer twitch ([d93ec0f](https://github.com/Yizack/nuxt-webhook-validators/commit/d93ec0f))
- **release:** V1.0.2 ([42a1ed8](https://github.com/Yizack/nuxt-webhook-validators/commit/42a1ed8))
- Delete workflow for now ([991e96b](https://github.com/Yizack/nuxt-webhook-validators/commit/991e96b))

### ❤️ Contributors

- Yizack Rangel ([@Yizack](http://github.com/Yizack))

