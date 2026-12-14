import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    target: "es2018",
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: true
  }
});
