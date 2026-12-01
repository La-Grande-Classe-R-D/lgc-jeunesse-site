// @vitest-environment node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");

function listSourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listSourceFiles(path);
    return /\.(tsx?|css)$/.test(name) ? [path] : [];
  });
}

// Chemins vers public/ cités dans le code : "/asset/…", "/download/…", "/favicon/…"
const references = listSourceFiles(SRC).flatMap((file) => {
  const content = readFileSync(file, "utf8");
  return [...content.matchAll(/["'(]\/((?:asset|download|favicon)\/[^"')?#\s]+)/g)].map((match) => ({
    file: relative(ROOT, file),
    path: match[1],
  }));
});

describe("fichiers de public/ référencés dans le code", () => {
  it("trouve des références à vérifier", () => {
    expect(references.length).toBeGreaterThan(0);
  });

  it.each(references)("$path (cité dans $file) existe", ({ path }) => {
    expect(existsSync(join(PUBLIC, decodeURIComponent(path)))).toBe(true);
  });
});
