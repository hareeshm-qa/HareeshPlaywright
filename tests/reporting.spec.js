const {test, expect} = require('@playwright/test')

test("Test1", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await expect(await page).toHaveTitle('Automation Testing Practice');
})

test("Test2", async ({page}) => {
    await page.goto("https://www.google.com/");
    await expect(await page).toHaveTitle('Google');
})