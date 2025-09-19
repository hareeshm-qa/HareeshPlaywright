import {test, expect} from '@playwright/test'

test('pop-up testing', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await page.waitForTimeout(2000);
        await dialog.accept('Hareesh');
    })
    await page.locator('#promptBtn').click();
})