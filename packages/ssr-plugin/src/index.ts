import type { Plugin } from "vite";

export function MySSRPlugin(): Plugin {
  return {
    name: "my-ssr-plugin",
  };
}
