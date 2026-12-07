import { spawnSync } from "node:child_process"
import { cpSync, existsSync, lstatSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(fileURLToPath(new URL("../", import.meta.url)))
const docs = path.resolve(root, "docs")
if (docs !== path.join(root, "docs") || !docs.startsWith(root + path.sep)) throw new Error("Unsafe output path")
if (existsSync(docs) && lstatSync(docs).isSymbolicLink()) throw new Error("Refusing symlink output directory")
const env = { ...process.env, NEXT_PUBLIC_BASE_PATH: "/CV-Zxc", NEXT_TELEMETRY_DISABLED: "1" }
for (const args of [["node_modules/next/dist/bin/next", "build"], ["node_modules/typescript/bin/tsc", "--noEmit", "--incremental", "false"]]) {
  const result = spawnSync(process.execPath, args, { cwd: root, env, stdio: "inherit" })
  if (result.status !== 0) process.exit(result.status || 1)
}
if (existsSync(docs)) rmSync(docs, { recursive: true })
cpSync(path.join(root, "out"), docs, { recursive: true })
writeFileSync(path.join(docs, ".nojekyll"), "")
console.log("GitHub Pages build ready in docs/ with base path /CV-Zxc")
