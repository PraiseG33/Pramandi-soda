# Pramadi Soda — Vue 3 + Vite

This project keeps the existing Pramadi Soda page and its interactions, using Vue 3 and Three.js.

## Run locally

1. Extract the ZIP.
2. Open this folder in VS Code.
3. In the terminal, run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite.

## Production build

```bash
npm run build
```

The page uses Vue's compiler-included ESM build because the existing HTML is mounted as an in-DOM Vue template. Do not switch `src/main.js` to the runtime-only Vue build unless the page is converted to a compiled `.vue` component.
