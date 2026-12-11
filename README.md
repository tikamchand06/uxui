# @uxarmy/ui

UXArmy's design system: shadcn/ui components compiled into one versioned package, used like antd.

## Install

1. Create a GitHub personal access token (classic) with the `read:packages` scope and export it:
   ```bash
   export GITHUB_TOKEN=ghp_xxx
   ```
2. Add `.npmrc` to your app:
   ```
   @uxarmy:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```
3. Install:
   ```bash
   npm i @uxarmy/ui
   ```

## Use

```tsx
import "@uxarmy/ui/styles.css";
import { ConfigProvider, Button, toast } from "@uxarmy/ui";

export default function App() {
  return (
    <ConfigProvider mode="light" theme={{ token: { primary: "#4f46e5", radius: "0.5rem" } }}>
      <Button onClick={() => toast.success("Saved")}>Save</Button>
    </ConfigProvider>
  );
}
```

- The default font is **Poppins**, falling back to the system font. The package doesn't bundle it, so load it in your app (e.g. `<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">`), or set `theme.token.fontSans` to another font.
- `mode`: `"light" | "dark" | "system"`. Read or change it with `useConfig()`.
- `theme.token`: overrides any design token. Every token in `globals.css` can be set: core colors (`primary`, `background`, `border`, …), `radius`, `fontSans`, `overlay`, `chart1`–`chart5`, `sidebar*` and the `code*` syntax colors. `themeTokenNames` lists them all.
- `radius` scales every corner: smaller and larger elements use fixed multiples of it, so `"0rem"` makes everything square.
- `theme.darkToken`: overrides applied on top of `token` in dark mode only, e.g. a lighter brand color for dark backgrounds.
- Nested `ConfigProvider`s follow the outer one's mode, and the innermost provider's tokens win.
- Every component reads colors from these tokens only. `src/theme.test.ts` fails if a component uses a hardcoded color, or if a token can't be set through `ConfigProvider`.
- `ConfigProvider` already includes the tooltip provider and the toaster.
- `Chart` (Recharts 3): cartesian charts draw nothing without a `<YAxis />`. Use `<YAxis hide />` if you don't want it visible.

## Develop

```bash
npm install
npm run dev        # Storybook on :6006
npm test           # unit tests + every story rendered in headless Chromium
npm run test:unit
npm run test:stories
npm run build      # dist/ with ESM, CJS, types and styles.css
```

In Storybook, **Theme → Customizer** previews many components at once. The color, radius and mode you pick there (or in the toolbar) apply to every story, and **Copy code** gives the matching `ConfigProvider` theme.

Add a shadcn component:

```bash
npx shadcn@latest add <name>
```

Components use the `base-vega` style (Vega look, Base UI primitives). After adding a component:

- The CLI writes `import { cn } from "cn"`. Change it to `from "@/lib/utils"`, and `npm uninstall cn` if it got installed.
- Remove any `next-themes` usage. Theme mode comes from `ConfigProvider`.
- Export the component from `src/index.ts` and add a `*.stories.tsx` next to it.
- Re-adding all components with `npx shadcn add --all` asks to overwrite existing files. Answer "no" so the customized `button.tsx`, `select.tsx` and `sonner.tsx` are kept.

Toasts use `sonner` (`toast()` export). shadcn's Base UI `toast.tsx` is installed but not exported, so there's only one toast API.

## Release

1. Run `npx changeset` and describe your change.
2. Merge to `main`. The Release workflow opens a "Version Packages" PR.
3. Merging that PR publishes to GitHub Packages.
