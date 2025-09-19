import {test, expect}from '@playwright/test'

test("Ok pop-up handling", async ({page})=> {
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain("alert");
        expect(dialog.message()).toContain("I am an alert box!");
        await dialog.accept();
    })

    await page.locator("//button[@id='alertBtn']").click();
})