
import {test, expect, chromium} from "@playwright/test"

test("Hard Assertions example", async ({page}) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google");
    await expect(page).toHaveURL("https://www.google.com");
    console.log("test execution done");
})

test("Soft Assertion Test", async ({page})=> {

    await page.goto("https://www.google.com");
    await expect.soft(page).toHaveTitle("Google1");  //its Failing here but execution still continues
    await expect(page).toHaveURL("https://www.google.com");
    console.log("test execution done");
})