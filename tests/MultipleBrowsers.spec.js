const {test, expect, chromium} = require('@playwright/test')

test('Handling multiple browsers', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const pagePromise = context.waitForEvent('page');
    await page.locator("//a[@class='blinkingText']").click();

    const newPage = await pagePromise;

    await expect(newPage).toHaveTitle('Software Testing Meetup 2025');

    await page.waitForTimeout(2000);
    await newPage.waitForTimeout(2000);
})