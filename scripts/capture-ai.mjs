import { readFile, lstat, realpath } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { log } from 'node:console'
import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

// Render captured, verified CLI output; these are not public service demos.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
for (const directory of [root, resolve(root, 'public'), resolve(root, 'public/demos')]) {
  if (await realpath(directory) !== directory) throw new Error('Redirected capture directory')
}
const execute = promisify(execFile)
const args = process.argv.slice(2)
const checkpointPath = args[0] === '--checkpoint' ? args.splice(0, 2)[1] : '../project100-index/docs/batch-071-080-releases.json'
if (!checkpointPath) throw new Error('A checkpoint path is required')
const checkpoint = JSON.parse(await readFile(resolve(root, checkpointPath), 'utf8'))
const requested = args
if (!requested.length || requested.some(id => !/^0(?:7[1-9]|80)$/.test(id))) {
  throw new Error('Usage: node scripts/capture-ai.mjs [--checkpoint path] 071 [072 ... 080]')
}
const browser = await chromium.launch()
try {
  for (const id of requested) {
    const release = checkpoint.releases.find(item => item.id === id && item.status === 'PASS')
    if (!release || release.repository_verified !== true) throw new Error(`No verified release checkpoint for ${id}`)
    if (!release.repository.startsWith('davidkairu1999/')) throw new Error('Unauthorized repository owner')
    const authoring = release.verification?.local?.packaging
    if (authoring?.status !== 'PASS' || typeof authoring.platform !== 'string' || !authoring.platform.trim() || typeof authoring.python !== 'string' || !authoring.python.trim()) throw new Error('Missing verified authoring runtime evidence')
    const repository = release.repository.split('/')[1]
    if (!repository.startsWith(`${id}-`) || repository.includes('..')) throw new Error('Invalid source repository')
    const projectRoot = resolve(root, '..', repository)
    if (await realpath(projectRoot) !== projectRoot) throw new Error('Redirected source repository')
    if (!/^[a-f0-9]{40}$/.test(release.sha)) throw new Error('Invalid verified commit')
    const { stdout: original } = await execute('git', ['show', `${release.sha}:docs/demo.txt`], {
      cwd: projectRoot, encoding: 'utf8', maxBuffer: 65536, timeout: 10000,
    })
    const transcript = original.replaceAll(resolve(root, '..'), '<workspace>')
    if (transcript.length > 16000) throw new Error('Transcript exceeds capture bound')
    const output = resolve(root, `public/demos/project-${id}-terminal.png`)
    try {
      await lstat(output)
      throw new Error(`Capture already exists: ${id}`)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    const page = await browser.newPage({ viewport: { width: 1440, height: 800 }, deviceScaleFactor: 1 })
    await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Verified Project 100 terminal transcript</title><style>
      *{box-sizing:border-box}body{margin:0;padding:48px;background:#0b1424;color:#edf4ff;font-family:ui-monospace,Menlo,monospace}
      .eyebrow{color:#72e4cf;font-size:16px;letter-spacing:2px}h1{font:600 38px/1.25 system-ui;margin:14px 0 28px}
      .terminal{border:1px solid #33465e;border-radius:15px;overflow:hidden;background:#111e30}
      .bar{padding:18px 24px;background:#192a40;color:#afc1d6;font:16px system-ui}.dots{color:#72e4cf;margin-right:18px}
      pre{margin:0;padding:30px;font-size:19px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
      footer{margin-top:24px;color:#afc1d6;font:15px/1.5 system-ui}
    </style><div class="eyebrow">PROJECT 100 / AI AND ML ENGINEERING</div><h1></h1><div class="terminal"><div class="bar"><span class="dots">● ● ●</span>Captured output from the actual synthetic demonstration</div><pre></pre></div><footer></footer></html>`)
    await page.locator('h1').evaluate((element, title) => { element.textContent = title }, `${id} — ${release.title}`)
    await page.locator('pre').evaluate((element, text) => { element.textContent = text }, transcript.trimEnd())
    const note = original === transcript ? '' : ' · Workspace paths abbreviated'
    await page.locator('footer').evaluate((element, text) => { element.textContent = text }, `Published source: ${release.repository} · Commit ${release.sha.slice(0, 12)} · Verified authoring platform: ${authoring.platform} · Python ${authoring.python} · Captured local demonstration; no public AI service · Personal learning remains pending${note}`)
    await page.screenshot({ path: output, fullPage: true })
    log(`Captured verified transcript: project-${id}-terminal.png`)
    await page.close()
  }
} finally {
  await browser.close()
}
