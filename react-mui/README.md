# MoveEasy React + Material UI

Standalone React recreation of the MoveEasy Get a Quote page for project requirement 6.

## Run locally

Install Node.js 20.19+ or 22.12+ and open a terminal in this folder.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

```bash
npm test
npm run build
npm run preview
```

## Implementation

- React components use props for the form and cost summary.
- React state controls inputs, quick-start presets, reset and feedback.
- Material UI supplies the theme, layout, typography, form controls, buttons, cards and alerts.
- The estimate updates as the form changes. Prices are demonstration values.
- The app is independent of the main HTML/CSS/JavaScript site and can be run from this folder alone.
