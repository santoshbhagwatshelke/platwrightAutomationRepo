import {test, chromium, expect} from '@playwright/test'


test('browser actions', async ({})=>{
    const chromeBrowser = await chromium.launch();  //default launch chrome browser
    const edgeBrowser = await chromium.launch({channel : 'msedge'}); //explicitly launch edge browser
    const browserContext = await edgeBrowser.newContext();// new browser context created
    await browserContext.clearCookies();
    const page = await browserContext.newPage();  //created newpage or tab within tjat browser contest
    await page.setViewportSize({width: 1920, height : 1080});
    await page.goto("https://www.google.com")
        await expect(page).toHaveTitle("Google");
    await page.goto("https://playwright.dev");
        //await expect(page).toHaveTitle("Playwright");
        console.log(await page.url());
        await page.goBack();
        //await expect(page).toHaveTitle("Google");
    await page.goForward();
        //await expect(page).toHaveTitle("");
        await page.reload();

     //Launching another page in the same context
     const page2 = await browserContext.newPage();
     await page2.goto("https://selenium.dev")

     console.log(await page2.url())
     await page.close();
     await browserContext.close();
     await chromeBrowser.close();
     await edgeBrowser.close();


});