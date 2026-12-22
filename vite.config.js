import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"
import fs from "fs"

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
}

function emailjsConfigScript(env) {
  const publicConfig = {
    serviceId: env.VITE_APP_EMAILJS_SERVICE_ID || "",
    templateId: env.VITE_APP_EMAILJS_TEMPLATE_ID || "",
    publicKey: env.VITE_APP_EMAILJS_PUBLIC_KEY || "",
  }
  return (
    "// Generado desde VITE_APP_EMAILJS_* en dev/preview/build; no editar a mano.\n" +
    `window.__UGR_EMAILJS__ = ${JSON.stringify(publicConfig)};\n`
  )
}

function ugrStatic(rootDir) {
  let env = {}
  const configPath = "/ugr/src/contact/config.js"
  const isConfigRequest = (url) => (url || "").split("?")[0] === configPath
  const sendConfig = (res) => {
    res.setHeader("Content-Type", "application/javascript; charset=utf-8")
    res.setHeader("Cache-Control", "no-store")
    res.end(emailjsConfigScript(env))
  }
  return {
    name: "ugr-static",
    configResolved(config) {
      env = loadEnv(config.mode, config.envDir || process.cwd(), "VITE_")
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (isConfigRequest(req.url)) return sendConfig(res)
        if (!req.url?.startsWith("/ugr")) return next()
        let filePath =
          req.url === "/ugr" || req.url === "/ugr/"
            ? "/ugr/index.html"
            : req.url
        const fullPath = path.join(__dirname, rootDir, filePath)
        fs.readFile(fullPath, (err, data) => {
          if (err) return next()
          res.setHeader(
            "Content-Type",
            MIME[path.extname(fullPath)] || "application/octet-stream",
          )
          res.end(data)
        })
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (isConfigRequest(req.url)) return sendConfig(res)
        if (!req.url?.startsWith("/ugr")) return next()
        let filePath =
          req.url === "/ugr" || req.url === "/ugr/"
            ? "/ugr/index.html"
            : req.url
        const fullPath = path.join(__dirname, rootDir, filePath)
        fs.readFile(fullPath, (err, data) => {
          if (err) return next()
          res.setHeader(
            "Content-Type",
            MIME[path.extname(fullPath)] || "application/octet-stream",
          )
          res.end(data)
        })
      })
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "ugr/src/contact/config.js",
        source: emailjsConfigScript(env),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), ugrStatic("public")],
})
