import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/mountWidget.tsx", // entry point for your embeddable widget
      name: "MyWidget",
      fileName: "my-widget"
    },
    rollupOptions: {
      output: {
        format: "umd", // universal module definition
        globals: {
          react: "React",
          "react-dom": "ReactDOM"
        }
      }
    }
  }
});
