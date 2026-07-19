import puppeteer from 'puppeteer-core'

const url = process.argv[2] || 'http://localhost:5178/'
const out = process.argv[3] || 'out.png'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
await sleep(1800)

// scroll through in steps to trigger IntersectionObserver reveals, the marquee
// scroll handler, and the character-reveal text; end at the bottom so the
// scroll-linked animations sit in their revealed state.
await page.evaluate(async () => {
  const step = 500
  const max = document.body.scrollHeight
  for (let y = 0; y <= max; y += step) {
    window.scrollTo(0, y)
    await new Promise((r) => setTimeout(r, 90))
  }
})
await sleep(1000)

await page.screenshot({ path: out, fullPage: true })
const h = await page.evaluate(() => document.body.scrollHeight)
console.log('shot', out, 'pageHeight', h)
await browser.close()
