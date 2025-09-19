import {test, expect} from '@playwright/test'

test('Page screen short', async ({page})=> {
    await page.goto('https://www.opencart.com/index.php?route=common/home');

    await page.screenshot({path : 'tests/ScreenShorts/' + 'HomePage.png'});
})


test('Full page screen short', async ({page})=> {
    await page.goto('https://www.opencart.com/index.php?route=common/home');

    await page.screenshot({path : 'tests/ScreenShorts/' + 'FullPage.png', fullPage : true });
})

test.only('Element screen short', async ({page})=> {
    await page.goto('https://www.opencart.com/index.php?route=common/home');

    await page.locator('.btn').screenshot({path : 'tests/ScreenShorts/' + 'ElementPage.png'});
})