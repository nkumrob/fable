import puppeteer from 'puppeteer-core'

const url = process.argv[2]
const out1 = process.argv[3]
const out2 = process.argv[4]
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required'],
})
const page = await browser.newPage()
const errs = []
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)) })
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message.slice(0, 160)))
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })

let rendered = false
try {
  await page.waitForFunction(() => {
    const r = document.getElementById('root')
    return r && r.children.length > 0 && r.innerText.includes('Venture')
  }, { timeout: 30000 })
  rendered = true
} catch (e) { errs.push('RENDER-TIMEOUT') }

let videoState = -1
try {
  await page.waitForFunction(() => {
    const v = document.querySelector('video')
    return v && v.readyState >= 2
  }, { timeout: 25000 })
} catch (e) { errs.push('VIDEO-NOT-READY') }
videoState = await page.evaluate(() => {
  const v = document.querySelector('video')
  return v ? { readyState: v.readyState, opacity: v.style.opacity } : null
})

await sleep(2600)
await page.screenshot({ path: out1 })

await page.evaluate(() => window.scrollTo(0, window.innerHeight))
await sleep(2600)
await page.screenshot({ path: out2 })

console.log('rendered:', rendered, '| video:', JSON.stringify(videoState))
console.log('ERRORS:', errs.slice(0, 8).join('  ||  ') || 'none')
await browser.close()
