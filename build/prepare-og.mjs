import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const encodedPath = fileURLToPath(new URL('../public/og.jpg.base64', import.meta.url))
const imagePath = fileURLToPath(new URL('../public/og.jpg', import.meta.url))

if (!existsSync(imagePath) && existsSync(encodedPath)) {
  const encodedImage = readFileSync(encodedPath, 'utf8').replace(/\s+/g, '')
  writeFileSync(imagePath, Buffer.from(encodedImage, 'base64'))
}
