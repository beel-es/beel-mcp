# Changelog

Las entradas las genera [release-please](https://github.com/googleapis/release-please)
a partir de los Conventional Commits fusionados en `master`.

## [0.13.0](https://github.com/beel-es/beel-mcp/compare/v0.12.0...v0.13.0) (2026-12-05)


### Novedades

* **deploy:** expose the sheet tools on mcp.beel.es ([aa607a5](https://github.com/beel-es/beel-mcp/commit/aa607a519ec095b6ecd3301086dcd6bee31cacc7))
* **deploy:** expose the sheet tools on mcp.beel.es ([1a045b4](https://github.com/beel-es/beel-mcp/commit/1a045b43fae4d8f911e1d5eccc37e17506d712a4))
* **policy:** expose the automation read tools behind a switch ([e6f1d0f](https://github.com/beel-es/beel-mcp/commit/e6f1d0fc412b28c38e14db2e6b538069f1f0db86))
* **policy:** expose the automation read tools behind a switch ([999ce3a](https://github.com/beel-es/beel-mcp/commit/999ce3a4b40c1360b47d1425d6c35f7907ca86fd))
* **policy:** start a flow run in Test behind a switch ([cb81515](https://github.com/beel-es/beel-mcp/commit/cb81515a18efd407ada98c7b8805833104e7bc4d))
* **policy:** start a flow run in Test behind a switch ([71d29d1](https://github.com/beel-es/beel-mcp/commit/71d29d1574546b1c98e5a9659c29ab303d4b9db2))


### Correcciones

* **cf:** keep a pending authorization for 24 hours ([2ad9596](https://github.com/beel-es/beel-mcp/commit/2ad95961a8eed6366ec3f111b4e7040b090c5e79))
* **cf:** keep a pending authorization for 24 hours ([4a333da](https://github.com/beel-es/beel-mcp/commit/4a333da3ea6d195ae1282df7a9713b883fe3ffe4))
* **cf:** ship the spec as JSON so the Worker starts within its CPU limit ([5d1bf7d](https://github.com/beel-es/beel-mcp/commit/5d1bf7d5f167ac5fdb9c148bd7adb8b0510aa3e0))
* **cf:** ship the spec as JSON so the Worker starts within its CPU limit ([366f714](https://github.com/beel-es/beel-mcp/commit/366f7141c9da512d70e251cb15357ae61e09fe5e))
* **ci:** typecheck generates the bundled assets it imports ([2c0726c](https://github.com/beel-es/beel-mcp/commit/2c0726c5df7f589bdf28034f7047776e300cb62a))
* **ci:** typecheck generates the bundled assets it imports ([1910af7](https://github.com/beel-es/beel-mcp/commit/1910af78a7e722eb0fa150fd6f1dda572aa0153d))
* **policy:** never expose operations the contract hides ([#187](https://github.com/beel-es/beel-mcp/issues/187)) ([1f97a20](https://github.com/beel-es/beel-mcp/commit/1f97a209eebf9bce8371a78818a0b388e0d7ed97))

## [0.12.0](https://github.com/beel-es/beel-mcp/compare/v0.11.0...v0.12.0) (2026-11-30)


### Novedades

* **cf:** a connect page at the server root with an Add to Claude link ([#166](https://github.com/beel-es/beel-mcp/issues/166)) ([7b16dd6](https://github.com/beel-es/beel-mcp/commit/7b16dd651c895e15de4b3cfb7c9b1f49217466e7))
* **cf:** BeeL. branding on the connect page ([#168](https://github.com/beel-es/beel-mcp/issues/168)) ([05190c2](https://github.com/beel-es/beel-mcp/commit/05190c21b1ef86d702f0b80382e7dc8e971f7952))
* **guardrails:** a sheet-loads guide on the sheet load tool ([1e9fd0f](https://github.com/beel-es/beel-mcp/commit/1e9fd0fdf32fce97d9d3068ca628ba8cb0429534))
* **mcpapp:** the BeeL. app, invoicing in a panel beside the conversation ([#158](https://github.com/beel-es/beel-mcp/issues/158)) ([1e19c47](https://github.com/beel-es/beel-mcp/commit/1e19c471b94ffea82d7bb02714dc3bdb004e7e70))
* **policy:** expose the sheet tools behind a switch, off by default ([6628d78](https://github.com/beel-es/beel-mcp/commit/6628d78aa6a384fc827193f464db87aafb59cba0))
* **policy:** keep automations off the ChatGPT surface ([eb63080](https://github.com/beel-es/beel-mcp/commit/eb630805e3ebaeaa011bd246a53318a1b31198bf))
* sheet tools behind a switch, with CSV bodies read from the contract ([9fee1d2](https://github.com/beel-es/beel-mcp/commit/9fee1d2b79c224a7da534991cc45d889afc15570))
* sync the API contract: bulk draft invoices and connection queries ([#173](https://github.com/beel-es/beel-mcp/issues/173)) ([9268a5a](https://github.com/beel-es/beel-mcp/commit/9268a5a4a9402b81ef84e8c598a01d2a48f2f6e9))
* **tools:** load a sheet from JSON rows or CSV text ([7ddec7c](https://github.com/beel-es/beel-mcp/commit/7ddec7cf18d201420fc72b4b72b7fddc51690771))


### Correcciones

* **guardrails:** say rows-or-csv and the CSV token cost once each ([73b336d](https://github.com/beel-es/beel-mcp/commit/73b336d3963ec5d5164c5c0b1b1556a132761cbe))
* **mcpapp:** BeeL. app as a card, faster views, and optional JSON bodies sent as {} ([#161](https://github.com/beel-es/beel-mcp/issues/161)) ([a6556d6](https://github.com/beel-es/beel-mcp/commit/a6556d6ec9bfb0a8a701ecd450d5eb4a40fbb132))
* **mcpapp:** drop the newest-panel-wins rule, which reached across conversations ([#162](https://github.com/beel-es/beel-mcp/issues/162)) ([21c99df](https://github.com/beel-es/beel-mcp/commit/21c99dfea17d94f66961ba07d067ddf9e0cfae5f))


### Cambios internos

* **spec:** read the CSV body alternative from the contract ([e5be607](https://github.com/beel-es/beel-mcp/commit/e5be6071d6a8b74e99d986a19b8e62e348d522bb))


### Documentación

* **deploy:** the server root now serves the connect page ([#167](https://github.com/beel-es/beel-mcp/issues/167)) ([64d93d5](https://github.com/beel-es/beel-mcp/commit/64d93d52ae5e5552ea434ffb2d0fb8ebeec1d442))
* the sheet tools switch in README and DEPLOY ([bd985bc](https://github.com/beel-es/beel-mcp/commit/bd985bc1851f5933be297b31105bb1f49fcd3afd))

## [0.11.0](https://github.com/beel-es/beel-mcp/compare/v0.10.0...v0.11.0) (2026-11-07)


### Novedades

* **spec:** sync the contract with the API in production ([#153](https://github.com/beel-es/beel-mcp/issues/153)) ([4e54a62](https://github.com/beel-es/beel-mcp/commit/4e54a6205de9010eeae3b7b831a7a68c49a789df))

## [0.10.0](https://github.com/beel-es/beel-mcp/compare/v0.9.0...v0.10.0) (2026-11-03)


### Novedades

* **cf:** a ChatGPT surface without restricted data ([38de47f](https://github.com/beel-es/beel-mcp/commit/38de47fb3414f56bcd890cfb76959a8096c70c29))
* **cf:** record MCP tool usage in product analytics ([dbd9eec](https://github.com/beel-es/beel-mcp/commit/dbd9eec1e232cbb1784f72464b6e144d4e317a9e))
* **cf:** record MCP tool usage in product analytics ([c98d623](https://github.com/beel-es/beel-mcp/commit/c98d623ee1af833ae532d0c6fd185f7094816af8))
* **cf:** serve OpenAI's plugin domain challenge ([093c063](https://github.com/beel-es/beel-mcp/commit/093c063b93829404d30e3628273a8d5f2b5b0c78))
* **cf:** serve OpenAI's plugin domain challenge ([d70f449](https://github.com/beel-es/beel-mcp/commit/d70f44921b089ad2e9ef10e6c404453e5737daad))
* **prompts:** fix-rejection and go-live-checklist workflow prompts ([#149](https://github.com/beel-es/beel-mcp/issues/149)) ([b7fa962](https://github.com/beel-es/beel-mcp/commit/b7fa962ac3e19d1de3a7dcc36d57e4209f6b0fe1))
* **spec:** sincroniza el contrato con la API en producción ([fc47844](https://github.com/beel-es/beel-mcp/commit/fc4784425c62c36693aaa27c52597eeec12b3eae))
* **spec:** sincroniza el contrato con la API en producción ([8a98c68](https://github.com/beel-es/beel-mcp/commit/8a98c6896b7273cec4b9fcbdb14a4edfdc085292))
* **tools:** CSV imports of managed accounts and customers as tools ([4490310](https://github.com/beel-es/beel-mcp/commit/449031001d5c3400d5cf1e13263b97f0e4fafc2b))
* **tools:** CSV imports of managed accounts and customers as tools ([aa96efd](https://github.com/beel-es/beel-mcp/commit/aa96efdaa7ea352c4b5d81c27fd4b1b8c42cf3bb))
* **tools:** name the BeeL API and its reference in tool descriptions ([9cb4ae0](https://github.com/beel-es/beel-mcp/commit/9cb4ae09b725318e7f6f83b11f856efda2c8d0b1))
* **tools:** name the BeeL API and its reference in tool descriptions ([dff0abc](https://github.com/beel-es/beel-mcp/commit/dff0abc357c0819834cc43435c229af5b24e8210))


### Correcciones

* accept the retired context argument from cached tool lists ([52bc284](https://github.com/beel-es/beel-mcp/commit/52bc284928f3e213e3ae8829df9dd1e8ad9f8769))
* accept the retired context argument from cached tool lists ([8201b28](https://github.com/beel-es/beel-mcp/commit/8201b284210a402dee8e5a19402692fbf603b14e))
* annotations and a ChatGPT surface for OpenAI's plugin review ([aa191e4](https://github.com/beel-es/beel-mcp/commit/aa191e4086b131c79a9f2a77441ce24250f39fb6))
* **build:** verify:package admite la salida de tools/list del contrato actual ([0127817](https://github.com/beel-es/beel-mcp/commit/012781745ed109b860385326c1b191556a19ef3b))
* **cf:** add no analytics argument to the tools ([c883dce](https://github.com/beel-es/beel-mcp/commit/c883dced7007f103acb1bda3f0b99d2a12ca9e9e))
* **cf:** add no analytics argument to the tools ([b688e35](https://github.com/beel-es/beel-mcp/commit/b688e35005a438d23452d85854984d1fceb8aca6))
* **cf:** close what an audit of the ChatGPT surface still found ([4a4029e](https://github.com/beel-es/beel-mcp/commit/4a4029e43233a01135e996e5f3f6d5f0d233cae5))
* **cf:** no recipient NIF filter on the ChatGPT surface ([d0333f8](https://github.com/beel-es/beel-mcp/commit/d0333f871fe3adb7ea373ab3e3850a7963f95c99))
* **cf:** no recipient NIF filter on the ChatGPT surface ([a87b74f](https://github.com/beel-es/beel-mcp/commit/a87b74fa7a0ea5a9a27576681d83aaa70580645a))
* **cf:** no standalone NIF check on the ChatGPT surface ([486e8f7](https://github.com/beel-es/beel-mcp/commit/486e8f7aac0a30fce62672a17b3bfe3feee8f1bd))
* **cf:** no standalone NIF check on the ChatGPT surface ([daa9fcb](https://github.com/beel-es/beel-mcp/commit/daa9fcb503e44a8b5bfdb10c24685e02586819cc))
* **cf:** the ChatGPT surface asks for a NIF only to register a customer ([0f9961a](https://github.com/beel-es/beel-mcp/commit/0f9961ac91bcb9287b0ed323a0eaff4084a7d5d8))
* **cf:** the ChatGPT surface asks for a NIF only to register a customer ([4b01e23](https://github.com/beel-es/beel-mcp/commit/4b01e23e28104dc2b1fe21685d50b91f2f7aba35))
* **cf:** tool descriptions on the ChatGPT surface claim no removed field ([7276b2c](https://github.com/beel-es/beel-mcp/commit/7276b2ca87d1cd1b4264f4d5018396a11e073a1b))
* **cf:** tool descriptions on the ChatGPT surface claim no removed field ([57c2bcf](https://github.com/beel-es/beel-mcp/commit/57c2bcf6e7b4f1b964ded615ba2c43349c174d6d))
* **mcpapp:** let the invoice viewer read the PDF in Claude ([b49184d](https://github.com/beel-es/beel-mcp/commit/b49184d81d52a3307a9795192fd4ae7dd8216183))
* **mcpapp:** let the invoice viewer read the PDF in Claude ([3ef62ff](https://github.com/beel-es/beel-mcp/commit/3ef62ff7f5829e5e815d409df71225c21f26a07d))
* **spec:** state a type on every top-level tool argument ([f4bf6d9](https://github.com/beel-es/beel-mcp/commit/f4bf6d955c5194d9335b8d77dc4b415602eb300a))
* **spec:** state a type on every top-level tool argument ([89202a8](https://github.com/beel-es/beel-mcp/commit/89202a82779c2aaf9f784720f42dea80a4150b41))
* **tools:** annotations that match what each tool does ([5e76ab5](https://github.com/beel-es/beel-mcp/commit/5e76ab55e7e5b4726855baac798a625b24b10dbc))
* **tools:** report setup readiness for the session's environment ([8b8eb2e](https://github.com/beel-es/beel-mcp/commit/8b8eb2e48f7ab6b7114cb8f58742ac75219becf2))
* **tools:** report setup readiness for the session's environment ([7aeb214](https://github.com/beel-es/beel-mcp/commit/7aeb2143a582ece974183d9a4c9f9966176faa71))
* **tools:** set destructiveHint on every hand-written tool ([97a52b1](https://github.com/beel-es/beel-mcp/commit/97a52b11f66375f3e9dc7c855f04466c35792b82))

## [0.9.0](https://github.com/beel-es/beel-mcp/compare/v0.8.0...v0.9.0) (2026-09-28)


### Novedades

* fewer calls and smaller results for agents building an integration ([#114](https://github.com/beel-es/beel-mcp/issues/114)) ([e816046](https://github.com/beel-es/beel-mcp/commit/e8160461b895ff5378dc4be99d17f89158d44d54))

## [0.8.0](https://github.com/beel-es/beel-mcp/compare/v0.7.0...v0.8.0) (2026-09-27)


### Novedades

* read docs by section and fiscal rules in batches ([#112](https://github.com/beel-es/beel-mcp/issues/112)) ([c38d46f](https://github.com/beel-es/beel-mcp/commit/c38d46f46ad26425ed924fc66659099bd750c383))

## [0.7.0](https://github.com/beel-es/beel-mcp/compare/v0.6.0...v0.7.0) (2026-09-27)


### ⚠ BREAKING CHANGES

* **docs:** beel_docs_search takes `query` (a string) instead of `terms` (a list), `limit` is capped at 20, and it accepts an optional `area`. beel_docs_get also accepts a result's url or md_url.

### Novedades

* **docs:** search through the docs site's search endpoint, read one page at a time ([9c7f990](https://github.com/beel-es/beel-mcp/commit/9c7f990ca3e61edad824f99dedd76a09593e33bd))
* **guidance:** one place for general guidance, short tool descriptions ([fb55f63](https://github.com/beel-es/beel-mcp/commit/fb55f63bf4114ce6aea51018aee8038b6649fc71))

## [0.6.0](https://github.com/beel-es/beel-mcp/compare/v0.5.0...v0.6.0) (2026-09-27)


### ⚠ BREAKING CHANGES

* payment-connection tools address the connection by connection_id instead of provider, and beel_create_series requires document_type.

### Novedades

* align with the production API contract (payment connections by connection_id, series document type, event resolution) ([#101](https://github.com/beel-es/beel-mcp/issues/101)) ([154f96f](https://github.com/beel-es/beel-mcp/commit/154f96f3526b1d0a54f97ebf7ca875a08a999fe3))
* **rules:** serve the published fiscal rules catalogue as tools and resources ([#103](https://github.com/beel-es/beel-mcp/issues/103)) ([241950e](https://github.com/beel-es/beel-mcp/commit/241950ec1d6073d2a490d526e79c099bffae0261))
* **rules:** tell the agent when to consult the fiscal rules ([#107](https://github.com/beel-es/beel-mcp/issues/107)) ([dad6050](https://github.com/beel-es/beel-mcp/commit/dad6050277cf1558400567526ea4fec9cda5db33))


### Correcciones

* **oauth:** answer every token-less request to /mcp with the challenge ([#99](https://github.com/beel-es/beel-mcp/issues/99)) ([21c5e2c](https://github.com/beel-es/beel-mcp/commit/21c5e2ccffc25f5dc3cc183c399343c304dd3d09))
* **oauth:** report why the token endpoint rejected an exchange ([#102](https://github.com/beel-es/beel-mcp/issues/102)) ([b8d045f](https://github.com/beel-es/beel-mcp/commit/b8d045f9c530ff72c9dfd9d3e15d145033c5c6a0))
* **oauth:** tell a transient upstream failure from a configuration fault ([#104](https://github.com/beel-es/beel-mcp/issues/104)) ([82a463e](https://github.com/beel-es/beel-mcp/commit/82a463e5522382893aaa83ae0449ae17c728861a))


### Documentación

* **agents:** what must not be written in a public PR ([#89](https://github.com/beel-es/beel-mcp/issues/89)) ([b53aa91](https://github.com/beel-es/beel-mcp/commit/b53aa91049a6b2fa09cb22b3bd5ba6141e06fb34))

## [0.5.0](https://github.com/beel-es/beel-mcp/compare/v0.4.2...v0.5.0) (2026-08-29)


### Novedades

* **discovery:** public resources/read and prompts/get, CSP meta in the viewer (#BEE-1443) ([#86](https://github.com/beel-es/beel-mcp/issues/86)) ([6edf8cd](https://github.com/beel-es/beel-mcp/commit/6edf8cd01d2d6de874c69fd6f7e8efef87b73a1a))
* **oauth:** advertise scopes_supported and add opt-in public discovery (#BEE-1443) ([#84](https://github.com/beel-es/beel-mcp/issues/84)) ([3ddaf71](https://github.com/beel-es/beel-mcp/commit/3ddaf7130e225fc7a79d9dd2462f2e6646550a19))
* **oauth:** agent_auth block in the authorization-server metadata (#BEE-1443) ([#88](https://github.com/beel-es/beel-mcp/issues/88)) ([dc72c12](https://github.com/beel-es/beel-mcp/commit/dc72c12344089285198d93aff6aed758a9329b27))


### Documentación

* AGENTS.md for coding agents and an Agent Plugins manifest (#BEE-1443) ([#87](https://github.com/beel-es/beel-mcp/issues/87)) ([2fda2d9](https://github.com/beel-es/beel-mcp/commit/2fda2d99459f5e360ca8dd70f79f29029a0ad811))

## [0.4.2](https://github.com/beel-es/beel-mcp/compare/v0.4.1...v0.4.2) (2026-08-29)


### Correcciones

* **security:** errores de autorización como 4xx, TTL en registros DCR, publish solo desde tag y sync-spec por PR ([#82](https://github.com/beel-es/beel-mcp/issues/82)) ([6353e83](https://github.com/beel-es/beel-mcp/commit/6353e83b76f6bb37f43cab9d0b979b1cb7ba8475))
* **spec:** el contrato sincronizado deja de citar los hosts de almacenamiento en sus ejemplos ([#83](https://github.com/beel-es/beel-mcp/issues/83)) ([195acec](https://github.com/beel-es/beel-mcp/commit/195acecf4a7429a06397cab1536fa36cdfd47ae2))


### Documentación

* **community:** plantillas de PR e issues, código de conducta y guía para contribuir ([#80](https://github.com/beel-es/beel-mcp/issues/80)) ([ff82f9a](https://github.com/beel-es/beel-mcp/commit/ff82f9a60b7433eb565acacb16848e1e674bf175))

## [0.4.1](https://github.com/beel-es/beel-mcp/compare/v0.4.0...v0.4.1) (2026-08-29)


### Documentación

* CHANGELOG versionado y badges de CI y releases en el README ([#76](https://github.com/beel-es/beel-mcp/issues/76)) ([79fcf89](https://github.com/beel-es/beel-mcp/commit/79fcf89e3bf95e3658f3a4b8757e7ed5d5fd59ed))

## 0.4.0 (2026-08-29)

### Novedades

* Validación de argumentos contra el schema de cada herramienta también en el servidor remoto (Cloudflare Workers).
* Nombres de herramienta coherentes con el contrato: `beel_get_company`, `beel_patch_company`, `beel_delete_company`, `beel_activate_company`, `beel_deactivate_company`, `beel_delete_company_logo` (antes `beel_*_by_id`).
* `destructiveHint`/`idempotentHint` derivados del contrato (`x-irreversible`, verbo HTTP, cabecera `Idempotency-Key`).
* Schemas más compactos y estrictos: sin `example` ni propiedades `readOnly`, `additionalProperties: false`.

### Correcciones

* El puente OAuth no reutiliza un estado de autorización; un fallo de refresco obliga a reconsentir; el entorno se lee del token emitido.
* `beel_get_setup_status` ya no informa "listo para emitir" cuando una comprobación falló; cada sección expone su error.
* `Idempotency-Key` solo en las operaciones que la declaran; los reintentos de mutaciones sin clave se limitan a 429/503.
* Se retira `beel_put_owner`: solo está disponible con sesión del dashboard, nunca con credencial de API.
