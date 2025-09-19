import { test, expect } from '@playwright/test'

test.skip('Key and mouse operation', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("[ondblclick='myFunction1()']").hover();

    await page.locator("[ondblclick='myFunction1()']").dblclick();

    await page.locator("[ondblclick='myFunction1()']").click({ clickCount: 2 });

    await page.locator("[ondblclick='myFunction1()']").click({ button: 'right' });

    await expect(await page.locator("#field2")).toHaveValue("Hello World!")

    await page.waitForTimeout(2000);

})

test('mouse actions 2', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const drag = await page.locator("#draggable");

    const drop = await page.locator("#droppable");

    //Approch1
    //await drag.dragTo(drop)

    //Approch2
    await drag.hover();
    await page.mouse.down();

    await drop.hover();
    await page.mouse.up();

    await page.waitForTimeout(2000);
})

test('Keyboard actions', async ({page}) => {
    await page.goto("https://gotranscript.com/text-compare");

    const field1 = await page.locator("[name='text1']");
    const field2 = await page.locator("[name='text2']");

    await field1.fill("My name is Hareesh");
    await page.keyboard.press('Control+A');

    await page.keyboard.press('Control+C');

    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    await page.keyboard.press('Control+V')


})