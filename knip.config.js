import { isCI } from "ci-info";

/** @import {KnipConfig} from "knip" */

/** @type {KnipConfig} */
const config = {
  workspaces: {
    ".": {
      entry: [
        // Production plugin entries
        "src/plugins/*",
        "packages/plugin-oxc/index.js",

        "scripts/**",

        // We use `new Function()` to create `import()` in our `bin` file (bin/prettier.cjs)
        // so there is no actual use of the CLI files
        "src/cli/index.js",
        "src/experimental-cli/index.js",

        // Tests
        "tests/config/browser-prettier/**",
      ],
      project: ["src/**", "scripts/**"],
      ignore: [
        "scripts/build/packages/*",
        "scripts/build/builders/javascript-module.js",
        "scripts/tools/**",
        "src/experimental-cli/**",
        "src/universal/*.browser.js",
      ],
      ignoreDependencies: ["ts-expect", "buffer"],
      ignoreBinaries: [],
    },
    website: {
      entry: [
        "playground/**/*.{js,jsx}",
        "src/pages/**/*.{js,jsx}",
        "static/**/*.{js,mjs}",
      ],
      ignoreDependencies: ["@docusaurus/plugin-content-docs"],
    },
    "scripts/tools/bundle-test": {},
    "scripts/tools/eslint-plugin-prettier-internal-rules": {},
    "scripts/release": {
      entry: ["release.js"],
    },
  },
};

export default config;
