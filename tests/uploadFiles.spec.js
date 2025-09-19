const {test, expect} = require('@playwright/test')

test.skip('single file upload', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //await page.locator('#singleFileInput').hover();
    await page.locator('#singleFileInput').setInputFiles('tests/ScreenShorts/SamplePDF1.pdf');

    await page.waitForTimeout(2000);

    await page.locator('#singleFileInput').setInputFiles([]);

    await page.waitForTimeout(2000);
})

test('multiple file upload', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator('#multipleFilesInput').hover();
    await page.locator('#multipleFilesInput').setInputFiles(['tests/ScreenShorts/SamplePDF1.pdf', 'tests/ScreenShorts/SamplePDF2.pdf']);

    await page.waitForTimeout(2000);

    await page.locator('#singleFileInput').setInputFiles([]);

    await page.waitForTimeout(2000);
})