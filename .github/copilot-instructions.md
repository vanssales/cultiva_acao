# Copilot instructions for this repository

- This project is a small static website for the Cultiva Ação “Cozinha da Horta” guide. It is not a framework app; it uses plain HTML, CSS, and vanilla JavaScript served directly from the repo root.
- The main entry point is `index.html`. Scripts are loaded with `defer` at the end of the body, in this order: `js/config.js`, `js/data/plants.js`, `js/picker.js`, `js/storage.js`, `js/form.js`.
- Treat `js/data/plants.js` as the source of truth for the catalog. `PLANTS` is an array of items with fields like `n`, `u`, `e`, and optional `p: 1` to mark a PANC item. Any UI change that lists or filters plant data should reuse this structure.
- `js/picker.js` renders the plant selector chips and the detail card. The `show(i)` function updates `#detail` and toggles `aria-pressed` on each chip; keep DOM IDs and the pattern of `aria-pressed` in sync with `index.html`.
- `js/form.js` handles the interest form: it dynamically builds checkboxes from `PLANTS`, enforces a maximum of 3 selected items, and composes a WhatsApp message using `CONFIG.whatsapp`.
- `js/storage.js` is intentionally defensive: it tries to use `window.claude.use("db")` and `window.claude.use("user")` only when the Claude runtime is present; otherwise it resolves `false` after a 4s timeout. Do not assume a local backend exists.
- `js/config.js` contains app-level values, especially `CONFIG.whatsapp` (Brazil number without formatting characters). Keep the contact data centralized there rather than hardcoding in multiple files.
- The CSS is split by concern: `css/tokens.css` for design tokens, `css/base.css` for resets/typography, and `css/layout.css`, `css/components.css`, `css/form.css` for page sections and form styling. Keep styling consistent with the existing palette and semantic classes.
- The visual language is “green/earthy”, with PANC items highlighted using the custom `--panc`/`--panc-bg` variables. When adding UI states, prefer existing CSS variables over new ad hoc colors.
- This project uses Portuguese copy and product language throughout (`Cozinha da Horta`, “PANC”, “Horta Completa”, WhatsApp flows). Preserve that wording and style in code, labels, and generated messages.
- There is no build step, package manager, or automated test runner in this repo. Validation is typically done by opening `index.html` in a browser or serving the folder with a static server.
- Prefer small DOM-first edits over frameworks or bundlers. If you add logic, keep it compatible with older browser JS patterns used here (`var`, function expressions, `forEach`, simple `document.createElement` DOM building).
- Keep IDs and form names aligned with the HTML. Examples: `#lista-form`, `#lista-out`, `input[name="item"]`, `input[name="dieta"]`, and `input[name="pancs"]` are intentionally used by the scripts.
- For new plant-related features, update both the data model in `js/data/plants.js` and the relevant rendering/validation logic in `js/picker.js` or `js/form.js`.
- The site includes a “free guide” + optional paid basket flow; the form can mention both the free guide and the optional `R$ 60,00` basket without mixing them. Preserve the distinction between the two in copy and logic.
- Do not assume an API or database exists. The “save” flow is best-effort and may fail silently, so user-facing messaging should still work even if persistence is unavailable.
- If you need to extend functionality, prefer adding plain JavaScript that fits the existing direct DOM patterns rather than introducing a framework or dependency tree.
- The repository is intentionally compact; when in doubt, read `index.html` plus the relevant `js/*.js` pair before making a change, rather than guessing at architecture.
