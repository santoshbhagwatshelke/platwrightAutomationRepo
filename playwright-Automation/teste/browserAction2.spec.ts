import {test, chromium, expect} from '@playwright/test'

test("Launch the Browser Manually", async ({})=>{

    const launchBrowser  = await chromium.launch({channel: 'msedge'})
    const browserContext = await launchBrowser.newContext();
    const page = await browserContext.newPage();
    await browserContext.clearCookies()
    await page.setViewportSize({width: 1080, height: 10800});
    page.goto("")

})