// Tiny static file server for production.
//
//   npm run server
//
import fs from "node:fs"
import path from "node:path"
import express from "express"

const PORT = process.env.PORT || 4000
const ROOT = path.resolve(import.meta.dirname, "..")
const UPLOAD_DIR = path.join(ROOT, "public", "uploads")
const DIST_DIR = path.join(ROOT, "dist")

fs.mkdirSync(UPLOAD_DIR, { recursive: true })

const app = express()

app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "7d" }))
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR))
  app.use((_req, res) => res.sendFile(path.join(DIST_DIR, "index.html")))
}

app.listen(PORT, () => console.log(`Site on http://localhost:${PORT}`))
