import type { Preview } from "@storybook/react";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "surface",
      values: [
        { name: "base",    value: "#FAFAF9" },
        { name: "surface", value: "#FFFFFF" },
        { name: "dark",    value: "#181818" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date:  /Date$/i,
      },
    },
    a11y: { config: {} },
  },
};

export default preview;
