import { access, copyFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const workerSource = `const worker = {
  async fetch(request, env) {
    const url = new URL(request.url)
    const response = await env.ASSETS.fetch(request)

    if (
      response.status !== 404 ||
      request.method !== "GET" ||
      url.pathname.includes(".")
    ) {
      return response
    }

    return env.ASSETS.fetch(
      new Request(new URL("/index.html", request.url), request),
    )
  },
}

export default worker
`

async function exists(path) {
  try {
    await access(path)
    return true
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return false
    }
    throw error
  }
}

export function sites() {
  let root = process.cwd()

  return {
    name: 'sites-static-worker',
    apply: 'build',
    configResolved(config) {
      root = config.root
    },
    async closeBundle() {
      if (process.env.GITHUB_ACTIONS === 'true') {
        return
      }

      const distDirectory = resolve(root, 'dist')
      const serverDirectory = resolve(distDirectory, 'server')
      const metadataDirectory = resolve(distDirectory, '.openai')
      const hostingConfig = resolve(root, '.openai', 'hosting.json')

      await mkdir(serverDirectory, { recursive: true })
      await mkdir(metadataDirectory, { recursive: true })
      await writeFile(resolve(serverDirectory, 'index.js'), workerSource)

      if (await exists(hostingConfig)) {
        await copyFile(
          hostingConfig,
          resolve(metadataDirectory, 'hosting.json'),
        )
      }
    },
  }
}
