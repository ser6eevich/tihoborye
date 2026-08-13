import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";

const outputDirectory = resolve("dist/client");

// GitHub Pages serves 404.html for direct SPA routes while keeping the requested URL.
await copyFile(resolve(outputDirectory, "index.html"), resolve(outputDirectory, "404.html"));
