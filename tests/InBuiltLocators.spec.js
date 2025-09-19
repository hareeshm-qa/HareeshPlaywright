const {test, expect} = require('@playwright/test')

test('In built locators testing', async ({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.getByPlaceholder('Enter Name').fill('Hareesh');

    await page.locator("//button[@class='submit-btn']").click();

    await expect(await page.locator('#result')).toBeVisible();

    await page.getByLabel('Country:').selectOption('canada');

    await page.waitForTimeout(3000);

    
})
