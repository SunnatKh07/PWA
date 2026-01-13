import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig(() => {
  const plugins: any[] = [react()];

  if (process.env.ANALYZE) {
    plugins.push(
      visualizer({ filename: "dist/stats.html", open: true }) as any
    );
  }

  return {
    plugins,
    build: {
      target: "es2020",
      minify: "esbuild",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes("node_modules")) {
              return "vendor";
            }
          },
        },
      },
    },
  };
});
