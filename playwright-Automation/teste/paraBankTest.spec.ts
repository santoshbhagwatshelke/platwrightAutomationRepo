import {test, expect} from '@playwright/test'

test("ParaBank App Test", async ({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
    //await expect.soft(page.locator('img[src="images/logo.gif"]')).toBeVisible();
    await expect(page.getByRole('img', { name: 'ParaBank' })).toBeVisible();
    await expect(page.locator('p[class="caption"]')).toHaveText("Experience the difference");
    await page.locator('input[name="username"]').fill("test123");
    await page.locator('input[name="password"]').fill("");
    await page.locator('input.button').click();
    await expect(page.locator('p[class="error"]')).toHaveText("Please enter a username and password.");
    await page.locator('li a[href="admin.htm"]').click();
    await page.locator('#accessMode1').check();
    const dropdown = page.locator('#loanProvider')
    await dropdown.scrollIntoViewIfNeeded();
    await dropdown.selectOption('Web Service');
    await page.locator('input[type="submit"][value="Submit"]').click();
    await expect(page.locator("#rightPanel p")).toHaveText("Settings saved successfully.");
    await page.locator('a[href="services.htm"]').nth(0).click();
    await expect(page.locator('span[class="heading"]').nth(0)).toBeVisible();
    await page.locator('span[class="heading"]').nth(1).scrollIntoViewIfNeeded();
    const row = await page.locator('//table/tbody[1]/tr')
    console.log(row.count());

    const column = await page.locator('//table/tbody[1]/tr[1]/td')
    console.log(column.count());


    console.log("Test case Passes");
    await page.pause();






    await page.waitForSelector({})

    await page.waitForEvent('popup')
    await page.waitForTimeout







})