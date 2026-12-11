import type { Preview } from "@storybook/react-vite";
import { ConfigProvider } from "../src/provider/config-provider";
import { type Brand, brands, buildTheme, type Radius, radii } from "./theme";
import "../src/styles/globals.css";

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    mode: {
      description: "Color mode",
      toolbar: { title: "Mode", icon: "contrast", items: ["light", "dark"], dynamicTitle: true },
    },
    brand: {
      description: "Primary color applied to every component",
      toolbar: { title: "Theme", icon: "paintbrush", items: [...Object.keys(brands), "custom"], dynamicTitle: true },
    },
    radius: {
      description: "Corner radius applied to every component",
      toolbar: { title: "Radius", icon: "component", items: Object.keys(radii), dynamicTitle: true },
    },
    customColor: { description: "Hex digits used when Theme is custom" },
  },
  initialGlobals: { mode: "light", brand: "default", radius: "default", customColor: "4f46e5" },
  parameters: {
    a11y: { test: "error" },
  },
  decorators: [
    (Story, { globals, parameters }) => (
      <ConfigProvider
        mode={globals.mode}
        theme={buildTheme(globals.brand as Brand, globals.radius as Radius, globals.customColor)}
      >
        {parameters.layout === "fullscreen" ? (
          <Story />
        ) : (
          <div className="bg-background p-6 text-foreground">
            <Story />
          </div>
        )}
      </ConfigProvider>
    ),
  ],
};

export default preview;
