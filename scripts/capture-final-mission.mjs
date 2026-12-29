import { readFile, writeFile, lstat, realpath } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createHash } from 'node:crypto'
import { log } from 'node:console'
import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

// Selected fields derived from genuine published runtime receipts, not invented console text.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
for (const path of [root, resolve(root, 'public'), resolve(root, 'public/demos')]) {
  if (await realpath(path) !== path) throw new Error('Redirected capture directory')
}
const execute = promisify(execFile)
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const args = process.argv.slice(2)
if (args.length !== 2 || args[0] !== '--checkpoint') throw new Error('Use --checkpoint reviewed-phase-checkpoint.json')
const checkpoint = JSON.parse(await readFile(resolve(root, args[1]), 'utf8'))
const ids = checkpoint.releases.map(release => release.id)
const first = ids[0] === '081' ? 81 : ids[0] === '091' ? 91 : 0
if (!first || ids.length !== 10 || ids.some((id, index) => id !== String(first + index).padStart(3, '0'))) throw new Error('Exactly one verified phase is required')
const label = `${ids[0]}-${ids.at(-1)}`
const proofPath = resolve(root, `public/demos/batch-${label}-captures.json`)
const outputs = ids.map(id => resolve(root, `public/demos/project-${id}-runtime.png`))
for (const output of [...outputs, proofPath]) {
  try {
    await lstat(output)
    throw new Error('Refusing to overwrite existing evidence capture')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
const proofs = []
const browser = await chromium.launch()
try {
  for (const [index, release] of checkpoint.releases.entries()) {
    if (release.status !== 'PASS' || release.repository_verified !== true || !/^[a-f0-9]{40}$/.test(release.sha)) throw new Error('Unverified release')
    if (!new RegExp(`^davidkairu1999/${release.id}-[a-z0-9-]+$`).test(release.repository)) throw new Error('Unauthorized source')
    const projectRoot = resolve(root, '..', release.repository.split('/')[1])
    if (await realpath(projectRoot) !== projectRoot) throw new Error('Redirected source repository')
    const authoring = release.verification?.local?.packaging
    if (authoring?.status !== 'PASS' || typeof authoring.platform !== 'string' || !authoring.platform.trim() || typeof authoring.python !== 'string' || !authoring.python.trim()) throw new Error('Missing authoring provenance')
    const { stdout: original } = await execute('git', ['show', `${release.sha}:docs/runtime.json`], {
      cwd: projectRoot, encoding: 'utf8', maxBuffer: 1_000_000, timeout: 10000,
    })
    const sourceHash = hash(original)
    if (release.runtime_evidence_hashes?.['docs/runtime.json'] !== sourceHash) throw new Error('Published receipt hash differs from checkpoint')
    const receipt = JSON.parse(original)
    for (const field of ['platform', 'python']) {
      if (Object.hasOwn(receipt, field) && receipt[field] !== authoring[field]) throw new Error('Runtime and packaging authoring provenance differ')
    }
    if (receipt.status !== 'PASS' || !Object.keys(receipt.checks ?? {}).length || !Object.values(receipt.checks).every(value => value === true) || !Object.keys(receipt.cleanup ?? {}).length || !Object.values(receipt.cleanup).every(value => value === true)) throw new Error('Runtime or cleanup incomplete')
    const fields = ['status', 'runtime_kind', 'python', 'platform', 'observed_seconds', 'elapsed_seconds', 'checks', 'cleanup']
    const selected = Object.fromEntries(fields.filter(key => Object.hasOwn(receipt, key)).map(key => [key, receipt[key]]))
    const rendered = JSON.stringify(selected, null, 2)
    if (rendered.length > 10000) throw new Error('Selected receipt view exceeds bound')
    const sourceUrl = `https://github.com/${release.repository}/blob/${release.sha}/docs/runtime.json`
    const page = await browser.newPage({ viewport: { width: 1440, height: 800 }, deviceScaleFactor: 1 })
    try {
      await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Verified runtime receipt</title><style>
        *{box-sizing:border-box}body{margin:0;padding:44px;background:#0b1424;color:#edf4ff;font-family:ui-monospace,Menlo,monospace}
        .eyebrow{color:#72e4cf;font-size:15px;letter-spacing:2px}h1{font:600 34px/1.25 system-ui;margin:12px 0 20px}
        .panel{border:1px solid #33465e;border-radius:14px;overflow:hidden;background:#111e30}
        .bar{padding:16px 24px;background:#192a40;color:#afc1d6;font:17px/1.5 system-ui}
        pre{margin:0;padding:26px;font-size:18px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
        footer{margin-top:22px;color:#afc1d6;font:15px/1.5 system-ui;overflow-wrap:anywhere}
      </style><div class="eyebrow">PROJECT 100 / VERIFIED RUNTIME EVIDENCE</div><h1></h1><div class="panel"><div class="bar">Selected fields from the actual authoring receipt · reformatted JSON · full evidence linked below</div><pre></pre></div><footer></footer></html>`)
      await page.locator('h1').evaluate((element, title) => { element.textContent = title }, `${release.id} — ${release.title}`)
      await page.locator('pre').evaluate((element, text) => { element.textContent = text }, rendered)
      await page.locator('footer').evaluate((element, text) => { element.textContent = text }, `Source: ${sourceUrl}\nFull receipt SHA256: ${sourceHash}\nVerified authoring environment: ${authoring.platform}, Python ${authoring.python}. Selected fields only; observations are not benchmarks. No public backend deployment. Personal learning remains pending.`)
      await page.screenshot({ path: outputs[index], fullPage: true })
      proofs.push({ id: release.id, repository: release.repository, sha: release.sha, source: 'docs/runtime.json', source_url: sourceUrl, source_sha256: sourceHash, selected_fields: Object.keys(selected), rendered_json_sha256: hash(rendered), png: `/demos/project-${release.id}-runtime.png`, png_sha256: hash(await readFile(outputs[index])), rendering: 'Selected actual fields, reformatted; no synthesized observations', authoring_platform: authoring.platform, python: authoring.python })
      log(`Captured verified runtime receipt: ${release.id}`)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
}
await writeFile(proofPath, JSON.stringify({ phase: label, captures: proofs }, null, 2) + '\n', { flag: 'wx' })
