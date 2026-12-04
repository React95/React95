## 10.4.11 (2026-12-04)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.16.0

## 10.4.10 (2026-12-03)

### 🩹 Fixes

- **core:** stop emitting rainbow-sprinkles internal type paths ([d1e9e225](https://github.com/React95/React95/commit/d1e9e225))

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.15.0

### ❤️ Thank You

- Moamen @moamen-ui

## 10.4.9 (2026-12-02)

### 🩹 Fixes

- **core:** start Tabs on the first tab that isn't disabled ([4274718c](https://github.com/React95/React95/commit/4274718c))

### ❤️ Thank You

- parthchilwerwar @parthchilwerwar

## 10.4.8 (2026-11-23)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.14.0

## 10.4.7 (2026-11-19)

### 🩹 Fixes

- **taskbar:** show a dotted outline on focused buttons ([eb63e4c5](https://github.com/React95/React95/commit/eb63e4c5))

### ❤️ Thank You

- Filipe Oliveira Cardoso @Filipcardos

## 10.4.6 (2026-11-16)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.13.0

## 10.4.5 (2026-11-12)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.12.0

## 10.4.4 (2026-11-12)

### 🩹 Fixes

- **core:** make the TaskBar's Start menu usable from the keyboard ([85a20cb8](https://github.com/React95/React95/commit/85a20cb8))

### ❤️ Thank You

- parthchilwerwar @parthchilwerwar

## 10.4.3 (2026-11-11)

### 🩹 Fixes

- **core:** require React 18, which useId needs ([d1c4e56c](https://github.com/React95/React95/commit/d1c4e56c))

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.11.0

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 10.4.2 (2026-11-10)

### 🩹 Fixes

- **core:** now stack modals in order they were focused ([17658c05](https://github.com/React95/React95/commit/17658c05))

### ❤️ Thank You

- lDavidSantiago

## 10.4.1 (2026-11-10)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.10.0

## 10.4.0 (2026-11-10)

### 🚀 Features

- **core:** keyboard navigation for List menus and submenus ([#566](https://github.com/React95/React95/issues/566))

### ❤️ Thank You

- Saisinare

## 10.3.0 (2026-11-10)

### 🚀 Features

- **core:** implement WAI-ARIA treeview pattern for Tree ([fd0dd965](https://github.com/React95/React95/commit/fd0dd965))

### ❤️ Thank You

- Muhamad Raza Haider

## 10.2.0 (2026-11-09)

### 🚀 Features

- **core:** implement WAI-ARIA tabs pattern for Tabs ([623a68a4](https://github.com/React95/React95/commit/623a68a4))

### ❤️ Thank You

- Muhamad Raza Haider

## 10.1.0 (2026-11-09)

### 🚀 Features

- **core:** make Tooltip keyboard-accessible per the WAI-ARIA tooltip pattern ([8cb17b6d](https://github.com/React95/React95/commit/8cb17b6d))

### ❤️ Thank You

- Muhamad Raza Haider

## 10.0.8 (2026-11-09)

### 🩹 Fixes

- **core:** draw the TitleBar title with a single text shadow ([99ffcd62](https://github.com/React95/React95/commit/99ffcd62))
- **core:** TitleBar title follows headerText and headerNotActiveText ([#580](https://github.com/React95/React95/issues/580))

### ❤️ Thank You

- Exalt24 @Exalt24

## 10.0.7 (2026-11-09)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.9.0

## 10.0.6 (2026-10-20)

### 🩹 Fixes

- **modal:** name the dialog after its title ([f405a7fc](https://github.com/React95/React95/commit/f405a7fc))

### ❤️ Thank You

- Muhamad Raza Haider

## 10.0.5 (2026-10-20)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.8.0

## 10.0.4 (2026-10-19)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.7.0

## 10.0.3 (2026-10-19)

### 🩹 Fixes

- **storybook:** find Video Playback controls by accessible name, assert Pause label ([306d7be5](https://github.com/React95/React95/commit/306d7be5))
- **video:** add accessible names to controls and progress slider ([191b120d](https://github.com/React95/React95/commit/191b120d))

### ❤️ Thank You

- Muhamad Raza Haider

## 10.0.2 (2026-10-16)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.6.0

## 10.0.1 (2026-10-16)

### 🧱 Updated Dependencies

- Updated @react95/icons to 2.5.4

# 10.0.0 (2026-10-15)

### 🚀 Features

- ⚠️  **core:** put the components' CSS in cascade layers ([aad22fbb](https://github.com/React95/React95/commit/aad22fbb))

### 🩹 Fixes

- **GlobalStyle:** let the body font reach every element, form controls included ([98262a66](https://github.com/React95/React95/commit/98262a66))

### ⚠️  Breaking Changes

- **core:** put the components' CSS in cascade layers  ([aad22fbb](https://github.com/React95/React95/commit/aad22fbb))
  CSS resets outside of a layer, like Tailwind v3's
  preflight or normalize.css, now win over React95's components (e.g.
  `button { padding: 0 }` undoes Button's padding). Put the reset in a
  layer and declare the order before React95's CSS loads, e.g. in the
  HTML's <head>: `<style>@layer reset, react95;</style>`.

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.7 (2026-10-15)

### 🩹 Fixes

- **core:** add accessible name to Range Simple story ([9598d794](https://github.com/React95/React95/commit/9598d794))
- **core:** add accessible name to Dropdown Simple story ([c49821b0](https://github.com/React95/React95/commit/c49821b0))

### ❤️ Thank You

- Muhamad Raza Haider

## 9.8.6 (2026-10-15)

### 🩹 Fixes

- **storybook:** add aria-label to icon-only TitleBar link ([9db87243](https://github.com/React95/React95/commit/9db87243))

### ❤️ Thank You

- Muhamad Raza Haider

## 9.8.5 (2026-10-08)

### 🩹 Fixes

- **TaskBar:** focus the next window outside of the state update ([6a4b5389](https://github.com/React95/React95/commit/6a4b5389))
- **Video:** don't throw when playback is blocked, and keep the play button in sync ([6c40b079](https://github.com/React95/React95/commit/6c40b079))
- **TaskBar:** update the clock every second, and show the time right away ([dc120e99](https://github.com/React95/React95/commit/dc120e99))
- **Modal:** register a modal once, so re-renders don't steal its focus ([99d3f2da](https://github.com/React95/React95/commit/99d3f2da))
- **Modal:** mark the active modal with aria-current ([4af91882](https://github.com/React95/React95/commit/4af91882))
- **Alert:** don't throw when the browser blocks the alert sound ([e5f9f563](https://github.com/React95/React95/commit/e5f9f563))
- **Alert:** name the icon after the alert type ([b8cc39ef](https://github.com/React95/React95/commit/b8cc39ef))
- **RadioButton:** keep the input's own class when a className is passed ([bcac2cf0](https://github.com/React95/React95/commit/bcac2cf0))

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.4 (2026-09-02)

### 🩹 Fixes

- **List:** restore missing submenu caret ([cdcd9823](https://github.com/React95/React95/commit/cdcd9823))
- **Checkbox:** restore missing check icon ([61886cbb](https://github.com/React95/React95/commit/61886cbb))

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.3 (2026-07-08)

### 🩹 Fixes

- **release:** pin the publish executor for dist-published packages ([2140baf8](https://github.com/React95/React95/commit/2140baf8))

### 🧱 Updated Dependencies

- Updated @react95/clippy to 2.2.3
- Updated @react95/icons to 2.5.3

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.2 (2026-07-08)

### 🩹 Fixes

- **release:** resync dist package.json version before publish ([b34f6f6f](https://github.com/React95/React95/commit/b34f6f6f))

### 🧱 Updated Dependencies

- Updated @react95/clippy to 2.2.2
- Updated @react95/icons to 2.5.2

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.1 (2026-07-08)

### 🩹 Fixes

- **core:** publish the built package instead of the source tree ([41011805](https://github.com/React95/React95/commit/41011805))

### 🧱 Updated Dependencies

- Updated @react95/clippy to 2.2.1
- Updated @react95/icons to 2.5.1

### ❤️ Thank You

- ggdaltoso @ggdaltoso

## 9.8.0 (2026-05-06)

### 🚀 Features

- export ListStatics interface for better accessibility ([86bd64fd](https://github.com/React95/React95/commit/86bd64fd))

### 🧱 Updated Dependencies

- Updated @react95/clippy to 2.2.0
- Updated @react95/icons to 2.5.0

### ❤️ Thank You

- ggdaltoso @ggdaltoso

# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [9.7.3](https://github.com/React95/React95/compare/@react95/core@9.7.2...@react95/core@9.7.3) (2026-05-01)

**Note:** Version bump only for package @react95/core





## [9.7.2](https://github.com/React95/React95/compare/@react95/core@9.7.1...@react95/core@9.7.2) (2026-04-30)

**Note:** Version bump only for package @react95/core





## [9.7.1](https://github.com/React95/React95/compare/@react95/core@9.7.0...@react95/core@9.7.1) (2026-04-07)


### Bug Fixes

* **Dropdown:** apply review suggestions ([b2023da](https://github.com/React95/React95/commit/b2023daa14e9bd2ca741f9835226ae368b5dc679))





# [9.7.0](https://github.com/React95/React95/compare/@react95/core@9.6.5...@react95/core@9.7.0) (2026-04-01)


### Features

* update module exports and prepublish script ([002f87f](https://github.com/React95/React95/commit/002f87f89978d602d40a659686b84e13f9f9527c))





## [9.6.5](https://github.com/React95/React95/compare/@react95/core@9.6.4...@react95/core@9.6.5) (2026-04-01)

**Note:** Version bump only for package @react95/core





## [9.6.4](https://github.com/React95/React95/compare/@react95/core@9.6.3...@react95/core@9.6.4) (2026-03-06)


### Bug Fixes

* **Alert:** optimize sound playback effect ([29ad98a](https://github.com/React95/React95/commit/29ad98aa953f2b839b19a74e88fdd917e55c38dc))
* **Modal:** use constants for empty buttons and menu ([e1f2eab](https://github.com/React95/React95/commit/e1f2eab6da637bc57a7ddb71464cafba0ed208e1))
* **Node:** use constant for empty children array ([8cdf899](https://github.com/React95/React95/commit/8cdf899b01356b80bd2e7e91441fb6c1fac9cfad))





## [9.6.3](https://github.com/React95/React95/compare/@react95/core@9.6.2...@react95/core@9.6.3) (2026-01-12)

**Note:** Version bump only for package @react95/core





## [9.6.2](https://github.com/React95/React95/compare/@react95/core@9.6.1...@react95/core@9.6.2) (2025-09-11)


### Bug Fixes

* **component/titlebar:** added fix for tailwind image constrained to parent width due to preflight ([f92647b](https://github.com/React95/React95/commit/f92647b4f7acaba65254ef66e3dc69f4f79edcf9)), closes [#477](https://github.com/React95/React95/issues/477)





## [9.6.1](https://github.com/React95/React95/compare/@react95/core@9.6.0...@react95/core@9.6.1) (2025-09-02)


### Bug Fixes

* correct type definition for TitleBarBackgroundProps in ModalProps ([c14439f](https://github.com/React95/React95/commit/c14439fd027a3280fcc658bfd23d7f924a9a5244))
* update TitleBar type to extend `as` prop ([6909883](https://github.com/React95/React95/commit/6909883c6888a928c6991b1414511f4f788b3dc6))





# [9.6.0](https://github.com/React95/React95/compare/@react95/core@9.5.2...@react95/core@9.6.0) (2025-07-22)


### Features

* add `useModal` hook for managing modal events ([c632d7e](https://github.com/React95/React95/commit/c632d7e475ac4a9c08862f4171433b1ce869e75c))
* enhance TaskBar modal management ([f143d62](https://github.com/React95/React95/commit/f143d62d6f4ac7466867f6d21f72b512fc4f92de))
* export `ModalEvents` and `useModal` from shared events ([74ad757](https://github.com/React95/React95/commit/74ad757b3aef9940005c051d8d2f14dc0a7d7d47))
* implement Emitter class and modal controller ([c3ff54d](https://github.com/React95/React95/commit/c3ff54d472838b031006e87806dd1dbe595135e0))
* integrate useModal for improved modal event handling ([e5a1853](https://github.com/React95/React95/commit/e5a18531cfad37a9cfae1ff8427ae5debbbf8075))





## [9.5.2](https://github.com/React95/React95/compare/@react95/core@9.5.1...@react95/core@9.5.2) (2025-06-30)

**Note:** Version bump only for package @react95/core





## [9.5.1](https://github.com/React95/React95/compare/@react95/core@9.5.0...@react95/core@9.5.1) (2025-06-30)

**Note:** Version bump only for package @react95/core





# [9.5.0](https://github.com/React95/React95/compare/@react95/core@9.4.1...@react95/core@9.5.0) (2025-06-29)


### Features

* add responsive conditions to display and box model properties ([bb858d8](https://github.com/React95/React95/commit/bb858d8663b62c08d999a2951d5b88322d806e2e))





## [9.4.1](https://github.com/React95/React95/compare/@react95/core@9.4.0...@react95/core@9.4.1) (2025-06-29)

**Note:** Version bump only for package @react95/core





# [9.4.0](https://github.com/React95/React95/compare/@react95/core@9.3.2...@react95/core@9.4.0) (2025-06-29)


### Bug Fixes

* adjust margin and spacing for Modal and TitleBar components ([02cd091](https://github.com/React95/React95/commit/02cd091973a7816af07fe92a95194be90678bf02))
* correct path for theme token types in package.json ([cf79fa2](https://github.com/React95/React95/commit/cf79fa2a46081b14b1bba34828907f0432800e73))


### Features

* Add new theme token files and update CSS theme files ([d1e68d1](https://github.com/React95/React95/commit/d1e68d16738b4a2d25260f734c0b8e641290b7d1))
* add type definitions and import paths for theme token files ([616ec5f](https://github.com/React95/React95/commit/616ec5f86d359360bc2cb4318b54019a14336612))





## [9.3.2](https://github.com/React95/React95/compare/@react95/core@9.3.1...@react95/core@9.3.2) (2025-06-27)

**Note:** Version bump only for package @react95/core





## [9.3.1](https://github.com/React95/React95/compare/@react95/core@9.3.0...@react95/core@9.3.1) (2025-06-01)


### Bug Fixes

* correct types path for contract in package.json ([52ab0f3](https://github.com/React95/React95/commit/52ab0f3523ab90ee52b71a88d046104a4bdf497a))





# [9.3.0](https://github.com/React95/React95/compare/@react95/core@9.2.2...@react95/core@9.3.0) (2025-05-31)


### Bug Fixes

* add Avatar component support in package.json ([e9124f6](https://github.com/React95/React95/commit/e9124f6309db3d0374c13c73598001dc4e1d1851))
* update icon for shadows in contract stories ([48da35b](https://github.com/React95/React95/commit/48da35b4142ca60b81c3244f7f587abc8dac734e))


### Features

* add contract export to package.json ([648794f](https://github.com/React95/React95/commit/648794f46237c4f86034d5a2b9601806b783faf2))
* add contract import to index.ts ([d09f7b9](https://github.com/React95/React95/commit/d09f7b9d7337cadb41964ea57c48ac469631d96a))





## [9.2.2](https://github.com/React95/React95/compare/@react95/core@9.2.1...@react95/core@9.2.2) (2025-05-31)


### Bug Fixes

* add className support to Checkbox component ([e5297ba](https://github.com/React95/React95/commit/e5297badef7b1d5b6f325f54e6745a8cd0a0e2e3))
* add className support to Fieldset component ([2492481](https://github.com/React95/React95/commit/2492481cd50a34ac274101ffe173b0d00178eefe))
* add className support to Input component ([785491a](https://github.com/React95/React95/commit/785491a0794f9d87c517a6a19c905fbb2f2c9741))
* add className support to Node and Tree components ([554a248](https://github.com/React95/React95/commit/554a248840ff03970395c33697ddb37f323134ee))
* add className support to RadioButton component ([8125951](https://github.com/React95/React95/commit/8125951c3a6e426d633a19648297243bf0250ebf))
* add className support to Tab component ([acf22f8](https://github.com/React95/React95/commit/acf22f828f44fca3f2e03cca90ea7786e7b6731c))
* add className support to TaskBar component ([01338eb](https://github.com/React95/React95/commit/01338ebe983b006a38b981496301339ca9a15075))
* add className support to TextArea component ([392be67](https://github.com/React95/React95/commit/392be67c10f56d73c428efa862a4ca03c388d9a5))
* enhance Avatar component to support additional className prop ([b134075](https://github.com/React95/React95/commit/b134075e9b36d8fcd1b8b0544bc0524e613b6f45))





## [9.2.1](https://github.com/React95/React95/compare/@react95/core@9.2.0...@react95/core@9.2.1) (2024-11-28)


### Bug Fixes

* list item background color on hover ([d8254df](https://github.com/React95/React95/commit/d8254dffc40c893e439934b4c3dcf399635c78ba))





# [9.2.0](https://github.com/React95/React95/compare/@react95/core@9.1.1...@react95/core@9.2.0) (2024-10-14)


### Bug Fixes

* **minimize feature fix:** the minimize feat broke the titlebaroptions if there was just one option ([64ad6d1](https://github.com/React95/React95/commit/64ad6d16ff7fa85dcb5bba7b6c272c22fe494367))
* **minimize feature:** change type to OptionProps instead of TitleBar.Minimize ([da116a7](https://github.com/React95/React95/commit/da116a71242df88d26511fe8dc56947bae64a639))
* **minimize modal feature:** changed it to be its own compound component ([3d36d59](https://github.com/React95/React95/commit/3d36d59c81a916d28b750e7c4631f2f6abc39b07))


### Features

* **a11y:** adding role `dialog` to modal and aria-hidden attribute ([ef38177](https://github.com/React95/React95/commit/ef38177ccda715f3f7e106559ac1361d7740888a))
* **functional minimize button:** adding a minimize button to any modal now makes it functional ([c0026f9](https://github.com/React95/React95/commit/c0026f95da0ba0896caf720a40caccd07443dc28))





## [9.1.1](https://github.com/React95/React95/compare/@react95/core@9.1.0...@react95/core@9.1.1) (2024-10-01)

**Note:** Version bump only for package @react95/core





# [9.1.0](https://github.com/React95/React95/compare/@react95/core@9.0.0...@react95/core@9.1.0) (2024-09-26)


### Features

* **resize dropdown:** this should make you able to resize the dropdown menu ([ab6c1da](https://github.com/React95/React95/commit/ab6c1da5fc0954a11d959f0c84bf950cd8bf54c1)), closes [#463](https://github.com/React95/React95/issues/463)





# [9.0.0](https://github.com/React95/React95/compare/@react95/core@8.1.3...@react95/core@9.0.0) (2024-09-20)


### Features

* adding modal events to TaskBar ([eada1a4](https://github.com/React95/React95/commit/eada1a47a177dde929ed2317ca49fedeaafeb8b9))
* **modal:** drop Modal{Context|Provider} in order to use event emitter ([fb8c04f](https://github.com/React95/React95/commit/fb8c04f405717311c8278d54b977f89781e70c0a))
* **modal:** revisit Modal ([023cb84](https://github.com/React95/React95/commit/023cb84b768aac3ffbf63a54024de9ce281a0706)), closes [#459](https://github.com/React95/React95/issues/459)
* **Titlebar:** add default options ([ab0c199](https://github.com/React95/React95/commit/ab0c199fd732fd385a5e11521f5e4de7f284752f))


### BREAKING CHANGES

* **modal:** The API changed giving you more behave and style control over Modals. We also
changed the library to handle the drag from `react-draggable` to `@neodrag/react`.
* **modal:** This changes how we use Modal. The API is simpler. You don't need its Context
anymore.





## [8.1.3](https://github.com/React95/React95/compare/@react95/core@8.1.2...@react95/core@8.1.3) (2024-09-17)

**Note:** Version bump only for package @react95/core





## [8.1.2](https://github.com/React95/React95/compare/@react95/core@8.1.1...@react95/core@8.1.2) (2024-09-12)


### Reverts

* **core:** reverting exports order ([d7910be](https://github.com/React95/React95/commit/d7910be5ebb9291887c88a709a439af916f5000d))





## [8.1.1](https://github.com/React95/React95/compare/@react95/core@8.1.0...@react95/core@8.1.1) (2024-09-11)


### Bug Fixes

* **clippy:** building clippy with vite ([373e3e9](https://github.com/React95/React95/commit/373e3e9b476ca61facf756b7b9ddb9ded16721a7))
* **core:** types as the first property for each export field ([6703d4e](https://github.com/React95/React95/commit/6703d4e9ee239189c77549c310d7d7fb5ffe480e))





# [8.1.0](https://github.com/React95/React95/compare/@react95/core@8.0.3...@react95/core@8.1.0) (2024-09-04)


### Features

* exporting each component in `exports` field ([496f2ec](https://github.com/React95/React95/commit/496f2ec6b459391a56891327d39108c755a1984a))





## [8.0.3](https://github.com/React95/React95/compare/@react95/core@8.0.2...@react95/core@8.0.3) (2024-08-30)

**Note:** Version bump only for package @react95/core





## [8.0.2](https://github.com/React95/React95/compare/@react95/core@8.0.1...@react95/core@8.0.2) (2024-08-23)

**Note:** Version bump only for package @react95/core





## [8.0.1](https://github.com/React95/React95/compare/@react95/core@8.0.0...@react95/core@8.0.1) (2024-08-22)


### Bug Fixes

* **core:** replace import/require path to aim `css` file directly, instead of itsmodule ([a578b9b](https://github.com/React95/React95/commit/a578b9b195e2e37e95ea82e95824daa9923aae1c)), closes [#446](https://github.com/React95/React95/issues/446) [#445](https://github.com/React95/React95/issues/445)





# [8.0.0](https://github.com/React95/React95/compare/@react95/core@7.0.2...@react95/core@8.0.0) (2024-05-21)


### Bug Fixes

* **Tree:** update node margin left ([90d8072](https://github.com/React95/React95/commit/90d80722297725dba353a4affec71d5a5f207fec))


### Features

* Avatar revisited! ([1b250d2](https://github.com/React95/React95/commit/1b250d2a8d010ae14e4e5b4e8568281af065ad60))
* better typings for `"as"` props ([3fe9a87](https://github.com/React95/React95/commit/3fe9a87c77601b62a9f51f45606d7487704e8765))
* building with vite ([fee3d29](https://github.com/React95/React95/commit/fee3d29d33df141312b2d04db53b8ae38957f60e))
* Checkbox revisited! ([8e7fb4f](https://github.com/React95/React95/commit/8e7fb4fdd1f819f7d248b1776900c4b7e6200c4f))
* **core:** Alert revisited! ([af215f0](https://github.com/React95/React95/commit/af215f033e4c195a3137a69c93d0879b8e186ea5))
* **core:** Cursors revisited! (part 2/2) ([0a5f7bf](https://github.com/React95/React95/commit/0a5f7bf26b7db3f913bc6f316e6ae0a4f9e36138))
* **core:** Cursos revisited ([18732a8](https://github.com/React95/React95/commit/18732a873d1161256a460a84ac8bc6625721b945))
* **core:** Dropdown revisited! ([e7342c5](https://github.com/React95/React95/commit/e7342c50badfeda0dc517cbfa7a54eb17999964a))
* **core:** extract styled from Button ([1f4e4ff](https://github.com/React95/React95/commit/1f4e4ff73132689d6eae1fd4860978c7212b5a51))
* **core:** Fieldset revisited! ([57b5c4e](https://github.com/React95/React95/commit/57b5c4eab7237b14e4633a68ef17936f562daf20))
* **core:** Frame revisited! ([ecd39e9](https://github.com/React95/React95/commit/ecd39e9100cb8ea73d8263187e49225efd1cdc5d))
* **core:** GlobalStyle revisited ([bd6205d](https://github.com/React95/React95/commit/bd6205dcc86763c3e75469639d2452b31cf25964))
* **core:** Input revisited! ([cf36279](https://github.com/React95/React95/commit/cf362793b5ec293fa765937116f13120822cad70))
* **core:** List revisited! (part 2/2) ([7e175e0](https://github.com/React95/React95/commit/7e175e0ef90ecc6a99f86fba5b015cf9f78d2d03))
* **core:** Modal revisited! ([b66afba](https://github.com/React95/React95/commit/b66afbaa49af28a9413d2b7b3fc0a135f0629dd9))
* **core:** more properties to Frame! :tada: ([1c423ea](https://github.com/React95/React95/commit/1c423eaaa9768e22bf18a9b0db0a615babaf8579))
* **core:** ProgressBar revisited! ([6e93f9f](https://github.com/React95/React95/commit/6e93f9f137721d787c4303cee64d5a75147cf52c))
* **core:** ProgressBar revisited! ([318ad89](https://github.com/React95/React95/commit/318ad899ee5582ff10cbb3226ddcedfbbbf4fa75))
* **core:** RadioButton revisited! ([cbf52c6](https://github.com/React95/React95/commit/cbf52c62f6d2744c842b406d6670098b020f0116))
* **core:** Range revisited! ([17e6218](https://github.com/React95/React95/commit/17e6218f93e69a847a0b29c61a94b125e2c4ab76))
* **core:** rewrite the whole library to use `vanilla-extract` ([b772c34](https://github.com/React95/React95/commit/b772c34261e8695bde7da8dfab143e55235265c0)), closes [#423](https://github.com/React95/React95/issues/423) [#407](https://github.com/React95/React95/issues/407)
* **core:** Tabs revisited! ([092cfec](https://github.com/React95/React95/commit/092cfecb7a8b3b7bb3f3562fef2c9e56acd207f3))
* **core:** TaskBar revisited! ([51d64db](https://github.com/React95/React95/commit/51d64db1d8aeb7c6eda23e658b44dac73bfecb72))
* **core:** TextArea revisited! ([617307d](https://github.com/React95/React95/commit/617307db9a38357d25edd05f732a35d79e749027))
* **core:** TitleBar revisited! ([270e96a](https://github.com/React95/React95/commit/270e96abdf2377bce0b3fe46367c8b4eddaf7db3))
* **core:** Tooltip revisited! ([6b60082](https://github.com/React95/React95/commit/6b60082eb4057d7f26d1d3da0aa4b1b84bcd5994))
* **core:** Tree revisited! ([53e26c6](https://github.com/React95/React95/commit/53e26c69e46020e79110d418d5414546f96c5153))
* **core:** Video revisited! ([34e5769](https://github.com/React95/React95/commit/34e57694e7edad67c28e404a60e94e1a9c61e621))
* create "Addon/Theme Changer" story ([9085bc7](https://github.com/React95/React95/commit/9085bc7dca65a2f75017b051afa2b3bdbca69883))
* create theme basics ([30ceb64](https://github.com/React95/React95/commit/30ceb64709d76a5ec2bbd516d30c94aecf7ace9b))
* export themes ([8a02ed3](https://github.com/React95/React95/commit/8a02ed3c5b27c9e035537ecbfd331175c9b59b5b))
* Frame complete! ([50ba3e8](https://github.com/React95/React95/commit/50ba3e825f6b1fca0e389408149c78e23bd5b0cd))
* install vanilla-extract ([cb8d5ca](https://github.com/React95/React95/commit/cb8d5ca1409e34e431184fdcfc2e90b7e7d97b27))
* List revisited! (part 1/2) ([64c21f3](https://github.com/React95/React95/commit/64c21f34a0f0e89d7488b91b4be708911c72a238))
* **Modal:** add missing icons ([03f1bc7](https://github.com/React95/React95/commit/03f1bc7f24e52a3fe28ceff67fa1080be072cf6b))
* started refactoring themes ([a9fffbf](https://github.com/React95/React95/commit/a9fffbf01b1d84d12e3ab1230989874ea8fdff9f))
* starting exporting all themes ([d0468b8](https://github.com/React95/React95/commit/d0468b8067bde327906471da19cb1b7dd171cdf3))
* ThemeProvider revisited! ([233e3aa](https://github.com/React95/React95/commit/233e3aa8a5086cd1016f93a002e23d7b21cd61c8))
* themes revisited! ([af58e5c](https://github.com/React95/React95/commit/af58e5cd595747c742e58e136038a3b04fb6215a))
* Tooltip with default date ([397caf9](https://github.com/React95/React95/commit/397caf99b6c754e31ac985a652f3ee8d7793bd9d))


### BREAKING CHANGES

* **core:** React95 now changes its styling core, from `styled-components`/`xstyled` to
`vanilla-extract`. This will change how the lib is installed and how to use the components





## [7.0.2](https://github.com/React95/React95/compare/@react95/core@7.0.1...@react95/core@7.0.2) (2024-01-18)


### Bug Fixes

* **core:** update click handlers to be more concise ([8011aac](https://github.com/React95/React95/commit/8011aac16737ce82e011c35117ad3a6a00a78ecf)), closes [#409](https://github.com/React95/React95/issues/409)





## [7.0.1](https://github.com/React95/React95/compare/@react95/core@7.0.0...@react95/core@7.0.1) (2024-01-11)

**Note:** Version bump only for package @react95/core





# [7.0.0](https://github.com/React95/React95/compare/@react95/core@6.2.0...@react95/core@7.0.0) (2024-01-09)


### Features

* **core:** revisiting components ([b712244](https://github.com/React95/React95/commit/b712244358388fa0002817e5c5cf84aa4a7e07ae))


### BREAKING CHANGES

* **core:** The icons are now pure SVG components. There is no need for adding or condiguring a
custom loader or anything like that anymore.





# [6.2.0](https://github.com/React95/React95/compare/@react95/core@6.1.6...@react95/core@6.2.0) (2023-12-15)


### Bug Fixes

* **font:** updating font files to have more characters than just basic ones ([74d9f79](https://github.com/React95/React95/commit/74d9f791b371e055e84e6ce17f6b8de899695e61))
* remove cursor default from everywhere ([28eedae](https://github.com/React95/React95/commit/28eedae814b612201f94f22eed1194662aefe7ab))


### Features

* add some cursors ([34912da](https://github.com/React95/React95/commit/34912da29398e71c75230cae6a00a0220f808ecf))





## [6.1.6](https://github.com/React95/React95/compare/@react95/core@6.1.5...@react95/core@6.1.6) (2023-10-18)

**Note:** Version bump only for package @react95/core





## [6.1.5](https://github.com/React95/React95/compare/@react95/core@6.1.4...@react95/core@6.1.5) (2023-10-17)

**Note:** Version bump only for package @react95/core





## [6.1.4](https://github.com/React95/React95/compare/@react95/core@6.1.3...@react95/core@6.1.4) (2023-10-16)

### Bug Fixes

- **globalstyle:** remove overflow from body ([cdb91db](https://github.com/React95/React95/commit/cdb91dbc2f75113df18c242464fcfe28459175ea))

## [6.1.3](https://github.com/React95/React95/compare/@react95/core@6.1.2...@react95/core@6.1.3) (2023-08-13)

**Note:** Version bump only for package @react95/core

## [6.1.2](https://github.com/React95/React95/compare/@react95/core@6.1.1...@react95/core@6.1.2) (2023-07-29)

### Bug Fixes

- **core:** disable overflow when using GlobalStyle ([c512a80](https://github.com/React95/React95/commit/c512a805bc763f07b735fcde3c29d65c21b52607))

## [6.1.1](https://github.com/React95/React95/compare/@react95/core@6.1.0...@react95/core@6.1.1) (2023-07-04)

**Note:** Version bump only for package @react95/core

# [6.1.0](https://github.com/React95/React95/compare/@react95/core@6.0.7...@react95/core@6.1.0) (2023-07-03)

### Bug Fixes

- making storybook working ([f12d281](https://github.com/React95/React95/commit/f12d281e36b0e3a3668f5b346e5cfaadf4a03d28))

### Features

- add `positionOffset` to Modal component ([52d88c4](https://github.com/React95/React95/commit/52d88c46e11b56c12a4b5f00b2dbc6d986ad5015))

## [6.0.7](https://github.com/React95/React95/compare/@react95/core@6.0.6...@react95/core@6.0.7) (2023-04-24)

**Note:** Version bump only for package @react95/core

## [6.0.6](https://github.com/React95/React95/compare/@react95/core@6.0.5...@react95/core@6.0.6) (2023-01-31)

**Note:** Version bump only for package @react95/core

## [6.0.5](https://github.com/React95/React95/compare/@react95/core@6.0.4...@react95/core@6.0.5) (2022-11-10)

**Note:** Version bump only for package @react95/core

## [6.0.4](https://github.com/React95/React95/compare/@react95/core@6.0.3...@react95/core@6.0.4) (2022-06-03)

### Bug Fixes

- **video:** spreading props in the right way ([27e9a5a](https://github.com/React95/React95/commit/27e9a5a06950c17c236850ac2d3ce55a9927082c))

## [6.0.3](https://github.com/React95/React95/compare/@react95/core@6.0.2...@react95/core@6.0.3) (2022-06-03)

**Note:** Version bump only for package @react95/core

## [6.0.2](https://github.com/React95/React95/compare/@react95/core@6.0.1...@react95/core@6.0.2) (2022-05-10)

### Bug Fixes

- **input:** update border-radius on iOS ([da015d3](https://github.com/React95/React95/commit/da015d353a50ca45be06d956d30fc72f034789c0)), closes [#335](https://github.com/React95/React95/issues/335)
- **taskbar:** prevent Clock to be rendered everytime ([9d576ff](https://github.com/React95/React95/commit/9d576ff913d6aebc3a4b459d8de9afdc843acfb3))
- **textarea:** update border-radius on iOS ([1242b69](https://github.com/React95/React95/commit/1242b69d5d74e216d4a9b54825515ec9853d3bca))

## [6.0.1](https://github.com/React95/React95/compare/@react95/core@6.0.0...@react95/core@6.0.1) (2022-05-04)

### Bug Fixes

- **deps:** fix core peerDependencies values ([e5ec5d6](https://github.com/React95/React95/commit/e5ec5d6afd9db31500f3d995437813ca1f0874e2)), closes [#331](https://github.com/React95/React95/issues/331)

# [6.0.0](https://github.com/React95/React95/compare/@react95/core@5.7.3...@react95/core@6.0.0) (2022-04-05)

### Bug Fixes

- **core:** update types (and re-exporting some in .d.ts) ([b511356](https://github.com/React95/React95/commit/b511356e8eb2a50542adc4acba42c640dfa74c0f))

### Features

- **core:** update [@xstyled](https://github.com/xstyled) from v1 to v3 ([bc1ef4a](https://github.com/React95/React95/commit/bc1ef4ad48cfaf8b2d905ec9b553ac2158ffe76a))

### BREAKING CHANGES

- **core:** `width` and `height` props wouldn't work anymore since @xstyled change its API

## [5.7.3](https://github.com/React95/React95/compare/@react95/core@5.7.2...@react95/core@5.7.3) (2022-02-15)

**Note:** Version bump only for package @react95/core

## [5.7.2](https://github.com/React95/React95/compare/@react95/core@5.7.1...@react95/core@5.7.2) (2021-12-19)

**Note:** Version bump only for package @react95/core

## [5.7.1](https://github.com/React95/React95/compare/@react95/core@5.7.0...@react95/core@5.7.1) (2021-12-19)

**Note:** Version bump only for package @react95/core

# [5.7.0](https://github.com/React95/React95/compare/@react95/core@5.6.0...@react95/core@5.7.0) (2021-12-16)

### Features

- **avatar:** create avatar component ([5abd770](https://github.com/React95/React95/commit/5abd770c5a77c02d21520c36b69310a33dec4101))
- **avatar:** now Avatar is receiving all Frame props :tada: ([dcd3bbb](https://github.com/React95/React95/commit/dcd3bbb11bd58c0726a4f3bffe1f5232e4ecd9ef))

# [5.6.0](https://github.com/React95/React95/compare/@react95/core@5.5.1...@react95/core@5.6.0) (2021-11-09)

### Bug Fixes

- **video:** adjust width of full screen icon ([5be7930](https://github.com/React95/React95/commit/5be79304fd8c8007d0ac3bb1a7dacee852fa2e45))

### Features

- **video:** add resource from full screen ([6475d89](https://github.com/React95/React95/commit/6475d891c221311df96fc9e75a826f58b1c2a779)), closes [#288](https://github.com/React95/React95/issues/288)
- **video:** add VideoRefs and getter ([ef745a9](https://github.com/React95/React95/commit/ef745a98a630189b78be204e6646f845d4df53d7)), closes [#288](https://github.com/React95/React95/issues/288)

## [5.5.1](https://github.com/React95/React95/compare/@react95/core@5.5.0...@react95/core@5.5.1) (2021-09-24)

**Note:** Version bump only for package @react95/core

# [5.5.0](https://github.com/React95/React95/compare/@react95/core@5.4.1...@react95/core@5.5.0) (2021-08-21)

### Bug Fixes

- **titlebar:** removing default icon prop from TitleBar ([ad4e3ed](https://github.com/React95/React95/commit/ad4e3ed99b6e585c5b775877f90bfe6bad6b9c17))

### Features

- **titlebar:** add Frame to the TitleBar and revisit the generated DOM tree ([5ff11d4](https://github.com/React95/React95/commit/5ff11d4c1469cff9ee8e43e97620eb97e312186f))
- **titlebar:** exporting it ([260f864](https://github.com/React95/React95/commit/260f864ef8186a3cd342c6b50d114015b747cc43))
- **titlebar:** exporting TitleBar as a separated component ([d9dbcd2](https://github.com/React95/React95/commit/d9dbcd20ad0b5e0418308780b20f6124ec949ce7))

## [5.4.1](https://github.com/React95/React95/compare/@react95/core@5.4.0...@react95/core@5.4.1) (2021-08-07)

**Note:** Version bump only for package @react95/core

# [5.4.0](https://github.com/React95/React95/compare/@react95/core@5.3.0...@react95/core@5.4.0) (2021-08-07)

### Features

- **cursor:** export all cursor ([ffee5b5](https://github.com/React95/React95/commit/ffee5b55cbf69426cff183bd858cf54d88af351e))

# [5.3.0](https://github.com/React95/React95/compare/@react95/core@5.2.3...@react95/core@5.3.0) (2021-07-13)

### Features

- **modal:** instant activation of modal on click rather than on mouseUp ([9694393](https://github.com/React95/React95/commit/969439358d1afc48733e16e160464d94ca9860c4))

## [5.2.3](https://github.com/React95/React95/compare/@react95/core@5.2.2...@react95/core@5.2.3) (2021-06-15)

**Note:** Version bump only for package @react95/core

## [5.2.2](https://github.com/React95/React95/compare/@react95/core@5.2.1...@react95/core@5.2.2) (2021-06-15)

### Bug Fixes

- **theme:** make theme prop optional ([c889686](https://github.com/React95/React95/commit/c8896862feb254f6c3fe6a75d6e372b8e269b0c3))

## [5.2.1](https://github.com/React95/React95/compare/@react95/core@5.2.0...@react95/core@5.2.1) (2021-06-11)

### Bug Fixes

- **TaskBar:** add alt attribute in logo ([a67cf0a](https://github.com/React95/React95/commit/a67cf0ad5922f5617d93455948ea3a604c01aed6))

# [5.2.0](https://github.com/React95/React95/compare/@react95/core@5.1.0...@react95/core@5.2.0) (2021-06-08)

### Features

- **docs:** add theme changer into storybook ([e6e79ea](https://github.com/React95/React95/commit/e6e79ea670c76971c1981ee930f2c29a89a0e2c2))
- **list:** add zIndex ([599b3c5](https://github.com/React95/React95/commit/599b3c51426a6168a7acef837aeaa1840a5b2d72))
- **theme:** add better typings for our theme object ([81dd134](https://github.com/React95/React95/commit/81dd134b7c5d05ce28044bb07afaa8437d3c44c2))
- **theme:** add input colors into theme ([9e98b21](https://github.com/React95/React95/commit/9e98b214be234f81bf1148a2ec801a40acc98097))
- **ThemeProvider:** add a lot of new themes ([097d9a2](https://github.com/React95/React95/commit/097d9a2222f2ae3df95d010b0d6ac4e8895e6a78))

# [5.1.0](https://github.com/React95/React95/compare/@react95/core@5.0.2...@react95/core@5.1.0) (2021-06-03)

### Features

- **video:** add forwardRef ([67be260](https://github.com/React95/React95/commit/67be26091e2e24e74620570f62b68269798c43bf))

## [5.0.2](https://github.com/React95/React95/compare/@react95/core@5.0.1...@react95/core@5.0.2) (2021-06-01)

### Bug Fixes

- **build:** use [@copyfiles](https://github.com/copyfiles) in all components ([585a48f](https://github.com/React95/React95/commit/585a48f7fa11b90eebffd9dddcbfa9ca21ae51a9)), closes [#262](https://github.com/React95/React95/issues/262)

## [5.0.1](https://github.com/React95/React95/compare/@react95/core@5.0.0...@react95/core@5.0.1) (2021-05-30)

### Bug Fixes

- **build:** add [@copyfiles](https://github.com/copyfiles) and make platform agnostic ([d8674c7](https://github.com/React95/React95/commit/d8674c7b991c7e06dac28faa0d186c3c2523801c)), closes [#262](https://github.com/React95/React95/issues/262)

# [5.0.0](https://github.com/React95/React95/compare/@react95/core@4.1.3...@react95/core@5.0.0) (2021-05-19)

### Bug Fixes

- make focus state only show for the right modal, rather than every one with the same title ([cd2a823](https://github.com/React95/React95/commit/cd2a82311a3f081073f6da980efd23b5fea92b03))
- **modal:** update taskbar icon and text on modal change ([a452b92](https://github.com/React95/React95/commit/a452b92dc03b6be58fbd03996200f3212e114333)), closes [#231](https://github.com/React95/React95/issues/231)

### Code Refactoring

- **modalprovider:** remove old removeWindows method and rename removeWindowById to removeWindow ([dc4c62b](https://github.com/React95/React95/commit/dc4c62b4cabc8e8406e319588bed84905f312873))

### BREAKING CHANGES

- **modalprovider:** Removes 'removeWindows' method from ModalProvider and replaces it iwth
  'removeWindow' which takes a window id

## [4.1.3](https://github.com/React95/React95/compare/@react95/core@4.1.2...@react95/core@4.1.3) (2021-05-03)

**Note:** Version bump only for package @react95/core

## [4.1.2](https://github.com/React95/React95/compare/@react95/core@4.1.1...@react95/core@4.1.2) (2021-04-29)

**Note:** Version bump only for package @react95/core

## [4.1.1](https://github.com/React95/React95/compare/@react95/core@4.1.0...@react95/core@4.1.1) (2021-04-23)

**Note:** Version bump only for package @react95/core

# [4.1.0](https://github.com/React95/React95/compare/@react95/core@4.0.1...@react95/core@4.1.0) (2021-04-21)

### Bug Fixes

- **Alert:** add missing semicolon ([bcd50be](https://github.com/React95/React95/commit/bcd50be6aa413594e2ca54635a816e4a2b5c6c28))
- **Alert:** make hasSound prop optional ([69613a7](https://github.com/React95/React95/commit/69613a72193b8ff2454a661d9abeccdcc2e55335))

### Features

- add hasSound prop to Alert as an option to display it with a CHORD sound ([b027ad4](https://github.com/React95/React95/commit/b027ad4f29dbbc4fe282522cdc3d5365a0e90861))

## [4.0.1](https://github.com/React95/React95/compare/@react95/core@4.0.0...@react95/core@4.0.1) (2021-04-20)

**Note:** Version bump only for package @react95/core

# [4.0.0](https://github.com/React95/React95/compare/@react95/core@3.0.7...@react95/core@4.0.0) (2021-04-19)

### Bug Fixes

- **icons:** fix 'main' for while building to make prevent build collisions ([a97c940](https://github.com/React95/React95/commit/a97c9401f83dab44e5e1def431492d66ecc4f1d7))

### Code Refactoring

- **icons:** export icons as individual components from @react95/icons ([9a9a562](https://github.com/React95/React95/commit/9a9a562071c09baaaa71f38e1a2abd66cca07aff)), closes [#235](https://github.com/React95/React95/issues/235) [#189](https://github.com/React95/React95/issues/189)

### BREAKING CHANGES

- **icons:** icons now need to be individually imported from the icons package instead of passed
  as strings

## [3.0.7](https://github.com/React95/React95/compare/@react95/core@3.0.6...@react95/core@3.0.7) (2021-03-09)

### Bug Fixes

- **core:** add types lookup attribute to package.json ([696769e](https://github.com/React95/React95/commit/696769e9dec68abfd2f1ddd44b04669dc70eb067))

## [3.0.6](https://github.com/React95/React95/compare/@react95/core@3.0.5...@react95/core@3.0.6) (2021-02-09)

### Bug Fixes

- **alert:** prevent Alert to be displayed in TaskBar as a WindowsButton ([ef0f997](https://github.com/React95/React95/commit/ef0f997e186c02f0d4b6018c4f2da609df3051eb))

## [3.0.5](https://github.com/React95/React95/compare/@react95/core@3.0.4...@react95/core@3.0.5) (2021-02-08)

### Bug Fixes

- **core:** use eot fonts correctly ([29c9c80](https://github.com/React95/React95/commit/29c9c80ef19ae35837dcbf7706059355f52fc5f2))

## 3.0.4 (2021-01-20)

**Note:** Version bump only for package @react95/core

## 3.0.3 (2021-01-20)

**Note:** Version bump only for package @react95/core

## 3.0.2 (2021-01-18)

**Note:** Version bump only for package @react95/core

## [3.0.1](https://github.com/React95/React95/compare/@react95/core@2.13.5-alpha.0...@react95/core@3.0.1) (2021-01-18)

**Note:** Version bump only for package @react95/core

# 3.0.0 (2021-01-18)

**Note:** Version bump only for package @react95/core

## 2.13.5-alpha.0 (2021-01-15)

**Note:** Version bump only for package @react95/core

## [2.13.4](https://github.com/React95/React95/compare/@react95/core@2.13.3...@react95/core@2.13.4) (2021-01-07)

### Bug Fixes

- **taskbar:** fixes text trunkation ([fb72963](https://github.com/React95/React95/commit/fb72963889a10af48a884169ac47ad882ff734fb)), closes [#203](https://github.com/React95/React95/issues/203)

## [2.13.3](https://github.com/React95/React95/compare/@react95/core@2.13.2...@react95/core@2.13.3) (2021-01-07)

### Bug Fixes

- **taskbar:** fix wrong icons when Modal is open ([2e31618](https://github.com/React95/React95/commit/2e31618040d05850654e2d3dbe13388ec71bf633))

## [2.13.2](https://github.com/React95/React95/compare/@react95/core@2.13.1...@react95/core@2.13.2) (2021-01-07)

**Note:** Version bump only for package @react95/core

## [2.13.1](https://github.com/React95/React95/compare/@react95/core@2.13.0...@react95/core@2.13.1) (2021-01-07)

### Bug Fixes

- **icons:** change CSS modules to a simplier CSS file ([c968dd5](https://github.com/React95/React95/commit/c968dd52b8f9c1981082b3da119b42641199054d))

# [2.13.0](https://github.com/React95/React95/compare/@react95/core@2.12.0...@react95/core@2.13.0) (2021-01-06)

### Bug Fixes

- **icon:** omit name to be forwarded to the HTML element ([2b17855](https://github.com/React95/React95/commit/2b1785518fa351cc576386bc0ca12b324fb9e65c))
- **icons:** add r95 class ([0068bdc](https://github.com/React95/React95/commit/0068bdcd9caaa6fe3c8e0235035754cc82fdedec))
- **icons:** fix weird missing icons ([c839923](https://github.com/React95/React95/commit/c8399239bba8508fb1d1372b39aee81d934a3780))

### Features

- **icons:** add @react9/icons CSS module to ThemeProvider ([5dadbdb](https://github.com/React95/React95/commit/5dadbdbdb1c77596d09c458cce35b2d9911b2d4b))

# [2.12.0](https://github.com/React95/React95/compare/@react95/core@2.11.5...@react95/core@2.12.0) (2020-11-16)

### Features

- **frame:** add overflow as prop ([a39d182](https://github.com/React95/React95/commit/a39d18226c89655bdc7774a220d54684c0c7b956))

## [2.11.5](https://github.com/React95/React95/compare/@react95/core@2.11.4...@react95/core@2.11.5) (2020-10-23)

### Bug Fixes

- **alert.tsx:** alert threw an error when used with next.js ([47f60ad](https://github.com/React95/React95/commit/47f60ad68689fde6c5d057032f74a051bca24b27))
- **alert.tsx:** nextjs bug with window object being undefined ([f8ef975](https://github.com/React95/React95/commit/f8ef97538b7f809e408fcd253ba9cb41326c7569))

## [2.11.4](https://github.com/React95/React95/compare/@react95/core@2.11.3...@react95/core@2.11.4) (2020-10-17)

**Note:** Version bump only for package @react95/core

## [2.11.3](https://github.com/React95/React95/compare/@react95/core@2.11.2...@react95/core@2.11.3) (2020-10-05)

### Bug Fixes

- **alert:** change DialogImages from enum to object ([2e9855e](https://github.com/React95/React95/commit/2e9855e350f3042b4ccc9ab6555b0ff2b2afd6cf))

## [2.11.2](https://github.com/React95/React95/compare/@react95/core@2.11.1...@react95/core@2.11.2) (2020-10-03)

**Note:** Version bump only for package @react95/core

## [2.11.1](https://github.com/React95/React95/compare/@react95/core@2.11.0...@react95/core@2.11.1) (2020-10-03)

**Note:** Version bump only for package @react95/core

# [2.11.0](https://github.com/React95/React95/compare/@react95/core@2.10.5...@react95/core@2.11.0) (2020-10-03)

### Bug Fixes

- **types:** adjust primitive types ([f22a39b](https://github.com/React95/React95/commit/f22a39b1c803fbfe24daccde0cfe422df0f94797))

### Features

- **icon:** add data-icon-name on Icon ([c1e998d](https://github.com/React95/React95/commit/c1e998db2c5eb016e21a6e33fdf78588e357bdf9))
- **icons:** add properly icons name when it appears ([ea45f20](https://github.com/React95/React95/commit/ea45f2046c916b2528d4c45d1acb16de71cb6a22))

## [2.10.5](https://github.com/React95/React95/compare/@react95/core@2.10.4...@react95/core@2.10.5) (2020-08-19)

### Bug Fixes

- **icons.stories:** keyed icon sizes by icon name ([0d3f3dc](https://github.com/React95/React95/commit/0d3f3dc7324f7538b56f3be16e2f7f6a51318dc9)), closes [#175](https://github.com/React95/React95/issues/175)

## [2.10.4](https://github.com/React95/React95/compare/@react95/core@2.10.3...@react95/core@2.10.4) (2020-07-13)

### Bug Fixes

- **build:** add assets files to the final package ([ca5f4db](https://github.com/React95/React95/commit/ca5f4db94aeb5b174435b84d27b4121822225ec4))

## [2.10.3](https://github.com/React95/React95/compare/@react95/core@2.10.2...@react95/core@2.10.3) (2020-06-14)

### Bug Fixes

- **register:** remove console.log ([27cdc97](https://github.com/React95/React95/commit/27cdc97467da79c08e10fa7d32472434e4ae2859))

## [2.10.2](https://github.com/React95/React95/compare/@react95/core@2.10.1...@react95/core@2.10.2) (2020-06-04)

**Note:** Version bump only for package @react95/core

## [2.10.1](https://github.com/React95/React95/compare/@react95/core@2.10.0...@react95/core@2.10.1) (2020-06-04)

**Note:** Version bump only for package @react95/core

# [2.10.0](https://github.com/React95/React95/compare/@react95/core@2.9.0...@react95/core@2.10.0) (2020-05-26)

### Features

- **video:** listen to "playing" event ([152a0a4](https://github.com/React95/React95/commit/152a0a423963ac344e91939897c7608392ab7f54))
- **video:** use aria-label attribute on buttons ([faf2ca7](https://github.com/React95/React95/commit/faf2ca7c590db82c61d574e673e058b7f8b04c43))
- **video:** use aria-label on stop button ([6d1c4c4](https://github.com/React95/React95/commit/6d1c4c4561826f856e931ab8a8dd62dbff55a939))

# [2.9.0](https://github.com/React95/React95/compare/@react95/core@2.8.0...@react95/core@2.9.0) (2020-05-21)

### Features

- **globalstyle:** add 95Video fontface to the GlobalStyle ([3106578](https://github.com/React95/React95/commit/3106578c6fdd368f18216bea0dc7850dd62c1435))
- **icon:** add bits per pixel prop to Icon Component ([f98ed2d](https://github.com/React95/React95/commit/f98ed2d51976a953e361b1db707093d9ce252b01))
- **icon:** add new prop `variant` ([26e6faf](https://github.com/React95/React95/commit/26e6fafdd4cfc99647208695db29c7980a155417))
- **video:** add 95Video font used for time counters ([ae36cca](https://github.com/React95/React95/commit/ae36cca06cf97e19a081e001ddead7ee0dc51cf5))
- **video:** add loadeddata eventlistener ([60a7453](https://github.com/React95/React95/commit/60a745339fa691f0525778c8cc2b4eb7288a43ca))
- **video:** new Video component ([e1b5fdf](https://github.com/React95/React95/commit/e1b5fdffc049f1916dffc669e90dd76c5933d5a6)), closes [#142](https://github.com/React95/React95/issues/142)
- **video:** new Video component :tada: ([ae2138e](https://github.com/React95/React95/commit/ae2138e5dc5d3159c7c0b1b10950521620555fe7)), closes [#142](https://github.com/React95/React95/issues/142)
- **video:** replace old font with the React95Video-Number new one ([e6cf520](https://github.com/React95/React95/commit/e6cf520ee361baadf9e054c8404b769965b3a0e8))

# [2.8.0](https://github.com/React95/React95/compare/@react95/core@2.7.0...@react95/core@2.8.0) (2020-05-15)

### Features

- **globalstyle:** add link hover pointer cursor style ([346c7cf](https://github.com/React95/React95/commit/346c7cf78ddf5d65015237598322a30b5904aa15))
- **icon:** add icon as an .ico should be ([6343e5d](https://github.com/React95/React95/commit/6343e5d04f616a9b64d82f25baad76441137c1c1))
- **icon:** default width and height now inherit by size prop ([3abeffb](https://github.com/React95/React95/commit/3abeffb88e313886c4cf10a58a06ef25f5d201c2))
- **icon:** extract Icon logic to the new useIcon custom hook ([d45b78b](https://github.com/React95/React95/commit/d45b78b05de0835b76ac4e6d49338a634df91cdf))
- **modal:** export Modal with forwardRef ([a1f850e](https://github.com/React95/React95/commit/a1f850e24d44ffb40e0f03328dd5a9d8b30d7159))
- **tests:** add waitRender function to our test utils ([9340985](https://github.com/React95/React95/commit/934098569ac21f4b363dc34bbd213d06fb8f0cb9))
- **textarea:** export TextArea with forwardRef ([d4be3c1](https://github.com/React95/React95/commit/d4be3c1927e7877eec64267c634d5b60f5a21db6))

# [2.7.0](https://github.com/React95/React95/compare/@react95/core@2.6.0...@react95/core@2.7.0) (2020-04-06)

### Features

- **frame:** add position to the Frame component ([9caf128](https://github.com/React95/React95/commit/9caf128316b4f644698987f9e16910eec10ea320))
- **theme:** add zIndices and its alias: modal and taskbar ([b454a4e](https://github.com/React95/React95/commit/b454a4e652077bf4e52fb10f2abb15738629e3db))

# [2.6.0](https://github.com/React95/React95/compare/@react95/core@2.5.4...@react95/core@2.6.0) (2020-03-31)

### Bug Fixes

- **clippy:** add 'MS Sans Serif' font-family to clippy baloon ([811e3ea](https://github.com/React95/React95/commit/811e3eacbe1873349db35dca6417c873d4f03824))
- **dropdown:** fix paddings on windows ([983be6b](https://github.com/React95/React95/commit/983be6b8e3379c3529e998c6e2e30272eda74c9d))
- **taskbar:** mock tooltip date on tests ([bea442a](https://github.com/React95/React95/commit/bea442a373b4513428986e01577725523b6a1d44))
- **windowbutton:** change proptype from string to node ([19bb88f](https://github.com/React95/React95/commit/19bb88f3e2150f7b92af495d5728be34729a8e64))

### Features

- **clippy:** lOOK WHO IS BACK!? ([dc0120f](https://github.com/React95/React95/commit/dc0120f7f7522c6a0cf86bdac57821e35dac496d))
- **modalcontext:** add defaultValues to createContext ([881831b](https://github.com/React95/React95/commit/881831bdf9078a638f24dd3fdf1c8aff2b597292))
- **taskbar:** add index to windowbutton key to be possible to have modals with the same name ([ffe53a7](https://github.com/React95/React95/commit/ffe53a752972b14d1693a29a12a0883a8683387b))
- **taskbar:** add taskbar to core index ([168568c](https://github.com/React95/React95/commit/168568c2ddd26d74581c505371d09639974265a4))
- **taskbar:** new component: TaskBar :tada: ([e065b7c](https://github.com/React95/React95/commit/e065b7cd95933c0ab9fa906502e993d8e26e056a))

## [2.5.4](https://github.com/React95/React95/compare/@react95/core@2.5.3...@react95/core@2.5.4) (2020-03-21)

### Bug Fixes

- **alert:** fix alert width ([d196f20](https://github.com/React95/React95/commit/d196f20a5d9a650ccd077a99abe578b88fee0448))
- **modal:** remove hardcoded width and height ([6cc1c1b](https://github.com/React95/React95/commit/6cc1c1b561e016572f20c04f79c68489162ed458)), closes [#105](https://github.com/React95/React95/issues/105)

## [2.5.3](https://github.com/React95/React95/compare/@react95/core@2.5.2...@react95/core@2.5.3) (2020-03-20)

### Bug Fixes

- **globalstyle:** add font-size into body ([be6a564](https://github.com/React95/React95/commit/be6a5649a4d93b0c46a494283597817754e65e79))

## [2.5.2](https://github.com/React95/React95/compare/@react95/core@2.5.1...@react95/core@2.5.2) (2020-03-20)

### Bug Fixes

- **globalstyle:** remove font-size rule for ANYBODY ([b5787a3](https://github.com/React95/React95/commit/b5787a3b06ed907ae87fbbb8bd98e610a3185cee)), closes [#132](https://github.com/React95/React95/issues/132)

## [2.5.1](https://github.com/React95/React95/compare/@react95/core@2.5.0...@react95/core@2.5.1) (2020-03-19)

### Bug Fixes

- **radiobutton:** fix text positioning ([2201e9c](https://github.com/React95/React95/commit/2201e9cc05d53311f955479f8d1436e07967d9af))

# [2.5.0](https://github.com/React95/React95/compare/@react95/core@2.4.5...@react95/core@2.5.0) (2020-03-19)

### Features

- **alert:** themed Alert component ([fdccfc3](https://github.com/React95/React95/commit/fdccfc3ff5a4dde547dc101e0533f236c4bcf6a6))
- **button:** themed Button component ([042c480](https://github.com/React95/React95/commit/042c48005d10de9554a7b68d8dcf8506ce04ae7b))
- **checkbox:** themed checkbox ([0bf9610](https://github.com/React95/React95/commit/0bf96105b02e7d97446dc861e5d9c30c432a94ec))
- **components:** add missing themes (bg, for most) ([a6c6ccb](https://github.com/React95/React95/commit/a6c6ccbd974a70e317c75eb6969d710244675745))
- **Dropdown:** Themed Dropdown component ([e3dc280](https://github.com/React95/React95/commit/e3dc280621dc59f8f643f655c7277a4f036fab8f))
- **Frame:** As a Box component, now we have the Frame! ([68f8ea5](https://github.com/React95/React95/commit/68f8ea539bb810d17cf420e0bdf16edb830373e9))
- **list:** themed entire List component ([d2fc6bc](https://github.com/React95/React95/commit/d2fc6bcba1bb2f85ef90542b94c7c9fb22635e75))
- **modal:** theme Modal component ([e16d1e5](https://github.com/React95/React95/commit/e16d1e5fea1f3a35661800eb021ac5c7bbe20f90))
- **progressbar:** themed ProgressBar component ([87d8512](https://github.com/React95/React95/commit/87d8512c9572df8d46f1eaa3053dea266a7231d2))
- **range:** themed Range component ([8b444a2](https://github.com/React95/React95/commit/8b444a2d4254214201f69c73af403c34210ecf5f))
- **React95ThemeProvider:** Add styles via React95ThemeProvider ([9ad0cbe](https://github.com/React95/React95/commit/9ad0cbe4ed9d0417fa1043bd7448395983bb1634))
- **tab:** add Frame to Tab Component ([1f018b2](https://github.com/React95/React95/commit/1f018b27724ee6d0b9cc195f1d888d2f5731803f))
- **test:** add @testing-library/react custom render ([d6d21c5](https://github.com/React95/React95/commit/d6d21c5b296b8fc95028e8466be4b46e06a402fa))
- **test:** replace @testing-library/react import to utils ([c8c962a](https://github.com/React95/React95/commit/c8c962a549a9748b71980eddd7eee04e6e094228))
- **theme:** add colors.bg key ([00268d2](https://github.com/React95/React95/commit/00268d29b0a7d8b022288b17f16d0721b8110fb0))
- **theme:** add more spaces ([92c881f](https://github.com/React95/React95/commit/92c881f14408948d047dcc3fa3f1843fa0b901d8))
- **theme:** add primary and secondary key to theme ([f66f0ee](https://github.com/React95/React95/commit/f66f0eee404a01e473b97f126f11c7201df076b8))
- **tooltip:** export tooltip with React.forwardRef ([bee59c1](https://github.com/React95/React95/commit/bee59c13e54dac8e31fbe6e0cc3948aa95f39926))
- **tree:** themed Tree Component ([3a0e706](https://github.com/React95/React95/commit/3a0e706e83f56112665e18b639189e49e3290a48))

## [2.4.5](https://github.com/React95/React95/compare/@react95/core@2.4.4...@react95/core@2.4.5) (2020-01-02)

### Bug Fixes

- **component:** Pass Checkbox styles down correctly. ([0e6e407](https://github.com/React95/React95/commit/0e6e407)), closes [#129](https://github.com/React95/React95/issues/129)

## [2.4.4](https://github.com/React95/React95/compare/@react95/core@2.4.3...@react95/core@2.4.4) (2019-09-15)

**Note:** Version bump only for package @react95/core

## [2.4.3](https://github.com/React95/React95/compare/@react95/core@2.4.2...@react95/core@2.4.3) (2019-09-03)

**Note:** Version bump only for package @react95/core

## [2.4.2](https://github.com/React95/React95/compare/@react95/core@2.4.1...@react95/core@2.4.2) (2019-09-03)

**Note:** Version bump only for package @react95/core

## [2.4.1](https://github.com/React95/React95/compare/@react95/core@2.4.0...@react95/core@2.4.1) (2019-09-03)

### Bug Fixes

- **Dropdown:** Fix rounded corner ([82416e0](https://github.com/React95/React95/commit/82416e0)), closes [#122](https://github.com/React95/React95/issues/122)

# 2.4.0 (2019-09-02)

### Features

- **storybook:** Update storybook to the last version ([647c3bd](https://github.com/React95/React95/commit/647c3bd))

# 2.5.0 (2019-09-02)

### Features

- **storybook:** Update storybook to the last version ([647c3bd](https://github.com/React95/React95/commit/647c3bd))
