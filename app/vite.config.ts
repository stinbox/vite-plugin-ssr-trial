import { defineConfig } from "vite";
import Inspect from "vite-plugin-inspect";
import { MySSRPlugin } from "ssr-plugin";

export default defineConfig({
  plugins: [Inspect(), MySSRPlugin()],
});
