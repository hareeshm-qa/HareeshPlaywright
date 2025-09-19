import {test, expect} from '@playwright/test'

test("auto suggestion handling", async ({page}) => {
    await page.goto("https://www.apsrtconline.in/oprs-web/guest/home.do?h=1");

    await page.locator("#fromPlaceName").pressSequentially('hyder');
    await page.waitForSelector('#ui-id-1');

    await page.locator("//ul[@id='ui-id-1']/li[2]/a/span[1]").click();

    await page.waitForTimeout(2000);
})