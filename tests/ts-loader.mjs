import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(`
      import fs from "node:fs";
      import path from "node:path";
      import { fileURLToPath, pathToFileURL } from "node:url";

      export async function resolve(specifier, context, nextResolve) {
        if (specifier.startsWith("@/")) {
          const base = path.resolve(process.cwd(), specifier.slice(2));
          for (const candidate of [base + ".ts", base + ".tsx", path.join(base, "index.ts")]) {
            if (fs.existsSync(candidate)) {
              return nextResolve(pathToFileURL(candidate).href, context);
            }
          }
        }

        if (
          (specifier.startsWith("./") || specifier.startsWith("../")) &&
          !path.extname(specifier) &&
          context.parentURL
        ) {
          const parentDir = path.dirname(fileURLToPath(context.parentURL));
          const base = path.resolve(parentDir, specifier);
          for (const candidate of [base + ".ts", base + ".tsx", path.join(base, "index.ts")]) {
            if (fs.existsSync(candidate)) {
              return nextResolve(pathToFileURL(candidate).href, context);
            }
          }
        }

        return nextResolve(specifier, context);
      }
    `)
);
