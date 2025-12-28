import typescript from "@rollup/plugin-typescript";
import { defineConfig } from "rollup";
import postcss from "rollup-plugin-postcss";

// rollup.config.mjs
export default defineConfig({
  input: "src/index.ts",
  output: {
    name: "ai-lead-score-beta",
    format: "es",
    dir: "dist",
  },
  external: ["react", "react-dom"],
  plugins: [
    typescript({
      tsconfig: "./tsconfig.json",
      exclude: ["**/__tests__/**", "**/*.test.ts", "**/*.test.tsx"],
    }),
    postcss({
      extract: false, // ✅ generates a separate .css file
      minimize: true,
      inject: true,
    }),
  ],
});
