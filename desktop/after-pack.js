// Runs after electron-builder has assembled the app and before it is signed or
// put into an installer.
//
// 1. Copies the Next.js standalone server into the app. electron-builder's
//    `extraResources` drops `node_modules` folders, which the server needs.
// 2. On macOS, gives the app a valid ad-hoc signature. Copying files into the
//    bundle breaks the signature Electron ships with, and macOS reports an app
//    with a broken signature as "damaged" once it has been downloaded, without
//    a way to open it anyway. An ad-hoc signature is not a developer identity:
//    macOS still warns, but lets the user allow the app in System Settings.
//    When a real signing identity is configured, electron-builder signs again
//    afterwards and replaces this signature.
const { execFile } = require('node:child_process')
const { cp, access } = require('node:fs/promises')
const path = require('node:path')
const { promisify } = require('node:util')

exports.default = async function afterPack(context) {
  const source = path.join(__dirname, '..', '.next', 'standalone')
  await access(path.join(source, 'server.js')).catch(() => {
    throw new Error(`No standalone build at ${source} — run "npm run build:server" first.`)
  })

  const isMac = context.electronPlatformName === 'darwin'
  const appPath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`)
  const resources = isMac ? path.join(appPath, 'Contents', 'Resources') : path.join(context.appOutDir, 'resources')

  await cp(source, path.join(resources, 'server'), { recursive: true })

  if (isMac) {
    const run = promisify(execFile)
    await run('codesign', ['--force', '--deep', '--sign', '-', appPath])
    await run('codesign', ['--verify', '--deep', '--strict', appPath])
  }
}
