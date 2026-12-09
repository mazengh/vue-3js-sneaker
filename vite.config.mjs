import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  base: "./",
  plugins: [vue({ template: { compilerOptions: { compatConfig: { MODE: 2 } } } }), vueJsx()],
  resolve: { alias: [ { find: /^vue$/, replacement: "@vue/compat" }, { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) } ], extensions: [".mjs",".js",".mts",".ts",".jsx",".tsx",".json",".vue"] },
  test: { globals: true, environment: "jsdom", setupFiles: ["./vitest.setup.js"], exclude: ["**/node_modules/**", "**/dist/**", "**/messy-code/**"] },
});
