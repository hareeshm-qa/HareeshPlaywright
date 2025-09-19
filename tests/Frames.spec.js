import {test, expect} from '@playwright/test'

test('frames handling', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame1 = await page.frameLocator('html > frameset > frame:nth-child(1)').locator("[name='mytext1']");
    console.log((await page.frames()).length);
    await frame1.fill('Hareesh');
    

    const frame2 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_2.html'})
    await frame2.fill("[name='mytext2']", "Meshvi");

    await page.waitForTimeout(2000);
})

test('child frames handling', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame3 = await page.frame({url :'https://ui.vision/demo/webtest/frames/frame_3.html'});

    const childFrames = await frame3.childFrames();

    await childFrames[0].locator(".AB7Lab").first().click();
     await page.waitForTimeout(2000);
})