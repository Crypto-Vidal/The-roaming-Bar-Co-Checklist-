# CLAUDE.md — The Roaming Bar Co. Checklist

This file provides context for AI assistants working in this repository.

---

## Project Overview

A standalone, single-page web application for tracking the business launch of **The Roaming Bar Co.** — a mobile bar/catering service. It is a personal productivity tool with no backend, no build step, and no external dependencies.

**Live use:** Open `index.html` directly in any modern browser.

---

## Repository Structure

```
The-roaming-Bar-Co-Checklist-/
├── index.html      # Single HTML page — all structure and markup
├── styles.css      # All styles (792 lines)
├── app.js          # All application logic (804 lines)
└── README.md       # User-facing documentation
```

Four files total. There is no `package.json`, no `node_modules`, no build tool, and no configuration files.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Markup      | HTML5 (semantic elements)           |
| Styling     | CSS3 with custom properties (vars)  |
| Logic       | Vanilla JavaScript (ES6+)           |
| Persistence | Browser `localStorage`              |
| Dependencies | **None**                           |

No frameworks (React, Vue, Angular). No preprocessors (Sass, TypeScript). No bundlers (Webpack, Vite).

---

## Application Architecture

The app is a two-tab SPA:

1. **Checklist tab** — 3 phases with 9 categories and 40+ sequential items for launching the business.
2. **Vault tab** — user-managed custom categories with freeform items, notes, and file/image uploads.

### Data Flow

```
checklistData (hardcoded in app.js)
       ↓
  loadState()  ←→  localStorage
       ↓
  appState { checklist, vault }
       ↓
  renderChecklist() / renderVault()
       ↓
  DOM updates
       ↓
  User interaction (click, input, paste)
       ↓
  State mutation + saveState()
```

### Key State Shape

```javascript
// Persisted in localStorage as JSON
appState = {
  checklist: {
    'item-id': { completed: boolean, notes: string },
    ...
  },
  vault: [
    {
      name: 'Category Name',
      items: [
        { id, title, notes, completed, imageData, fileData, fileName }
      ]
    },
    ...
  ]
}
```

### Checklist Categories (hardcoded in `app.js`)

| Phase | Category ID             | Description              |
|-------|-------------------------|--------------------------|
| 1     | `legal-compliance`      | Legal & Compliance       |
| 1     | `branding-equipment`    | Branding & Equipment     |
| 1     | `service-pricing`       | Service & Pricing        |
| 1     | `sales-infrastructure`  | Sales Infrastructure     |
| 2     | `booking-process`       | Booking Process          |
| 2     | `operational-workflow`  | Operational Workflow     |
| 3     | `social-media`          | Social Media             |
| 3     | `partner-development`   | Partner Development      |
| 3     | `daily-operations`      | Daily Operations         |

---

## Key Functions in `app.js`

| Function                  | Purpose                                          |
|---------------------------|--------------------------------------------------|
| `loadState()`             | Reads `appState` from `localStorage`             |
| `saveState()`             | Serialises `appState` to `localStorage`          |
| `initializeTabs()`        | Wires the Checklist / Vault tab toggle           |
| `initializePhaseToggles()`| Collapsible phase sections                       |
| `renderChecklist()`       | Renders all phases and items from `checklistData`|
| `renderVault()`           | Renders all vault categories and items           |
| `createChecklistItem()`   | Builds a single checklist item DOM node          |
| `toggleCheckbox(id)`      | Toggles completion state and saves               |
| `updateNotes(id, value)`  | Updates notes for a checklist item and saves     |
| `updateProgress()`        | Recalculates and renders the progress bar        |
| `addVaultCategory(name)`  | Adds a new vault category                        |
| `addVaultItem(...)`       | Adds an item to a vault category                 |
| `deleteVaultItem(...)`    | Removes an item from vault                       |
| `deleteVaultCategory(i)`  | Removes a vault category                         |
| `handleImageUpload()`     | Reads image file and stores as base64 in state   |
| `handleFileUpload()`      | Reads file and stores as base64 in state         |
| `handlePaste()`           | Intercepts clipboard paste for images            |

---

## CSS Conventions

### Custom Properties (Design Tokens)

```css
--primary-color:   #2c3e50   /* dark blue-gray — headers, nav */
--secondary-color: #34495e   /* lighter blue-gray */
--accent-color:    #d4af37   /* gold — highlights, checkmarks */
--success-color:   #27ae60   /* green — completed states */
--bg-color:        #f8f9fa   /* page background */
--text-color:      #2c3e50
--border-color:    #e0e0e0
```

### Naming Pattern

- Component classes use kebab-case: `.phase-header`, `.checklist-item`, `.vault-category`
- State classes: `.completed`, `.active`, `.collapsed`
- Transitions: `0.3s ease` is the standard duration
- Layout: Flexbox throughout; no CSS Grid

---

## JavaScript Conventions

- **No classes** — functional style with plain functions
- **camelCase** for all variable and function names
- **kebab-case** for HTML `id`/`data-*` attributes
- Event handlers for dynamic vault content use `onclick=` inline attributes (because vault items are re-rendered via `innerHTML`)
- Static checklist items use `addEventListener` via `renderChecklist()`
- No module system — all code shares a single global scope; functions used by inline handlers are attached to `window`

---

## HTML Conventions

- Semantic HTML5: `<header>`, `<nav>`, `<section>`
- `data-*` attributes drive JS selection: `data-tab`, `data-phase`, `data-id`
- The checklist markup is **fully generated by JavaScript** — `index.html` contains no checklist items
- The vault markup is also fully JS-generated

---

## Modifying the Checklist Content

All checklist items live in the `checklistData` object near the top of `app.js`. Each item follows this shape:

```javascript
{
  id: 'unique-kebab-id',
  title: 'Short action title',
  details: 'Expanded description shown when the item is opened.',
  completed: false,  // initial state — overridden by localStorage
  notes: ''
}
```

To add a new item, append an object to the relevant category array. The `id` must be globally unique across all categories.

To add a new category, add a new array key to `checklistData`, then add a corresponding HTML `<section>` in `index.html` and handle it in `renderChecklist()`.

---

## Vault Behaviour

- Vault categories and items are stored entirely in `localStorage` (not hardcoded)
- Items support: title, notes, image attachment (base64), file attachment (base64), completion toggle
- Images and files are stored as base64 strings — large files will inflate `localStorage` usage (5 MB browser limit)
- The "Add Category" modal is defined in `index.html`; the "Add Item" modal is injected by JS

---

## Development Workflow

There is no build step. To develop:

1. Edit `index.html`, `styles.css`, or `app.js` in any text editor
2. Open (or refresh) `index.html` in a browser
3. Use browser DevTools for debugging — all state is visible in `Application → Local Storage`

To clear state during testing: `localStorage.removeItem('roamingBarChecklist')` in the browser console.

---

## No Testing Infrastructure

There are no automated tests. Verification is manual:

- Open the page in a browser
- Exercise the feature
- Check `localStorage` in DevTools to confirm state was saved correctly

---

## Deployment

No build required. Deployment options:

- **GitHub Pages** — push to `gh-pages` branch
- **Static host** (Netlify, Vercel, AWS S3) — upload the four files
- **Local use** — share the folder or a ZIP; open `index.html` directly

---

## Git Branches

| Branch                                    | Purpose                      |
|-------------------------------------------|------------------------------|
| `master`                                  | Production-ready main branch |
| `claude/checklist-tracker-app-Cmvw0`     | Previous Claude feature work  |

New Claude branches should follow the pattern `claude/<short-description>-<session-id>`.

---

## Important Constraints

- **Do not add external dependencies** — the zero-dependency nature is intentional
- **Do not introduce a build step** unless the user explicitly requests it
- **Preserve the localStorage key** `'roamingBarChecklist'` — changing it breaks existing user data
- **Do not rename category IDs** in `checklistData` — they are used as localStorage keys; renaming loses saved state
- **Keep inline `onclick=` handlers** on vault items — they are re-rendered via `innerHTML` so `addEventListener` cannot be used on those elements
