const {test, expect, chromium} = require('@playwright/test');
const { stat } = require('fs');

test('Fixtures test', async ({browser})=> {
    //const browser = await chromium.launch();
    const context1 = await browser.newContext();
    const page = await context1.newPage();
    await page.goto("https://demo.automationtesting.in/Register.html");
    const skillOptions1 = await page.locator('#Skills option').allTextContents();
    

    console.log(await skillOptions1.length)

    // for (let i =0; i<await skillOptions1.count(); i++){
    //     console.log(await skillOptions1.nth(i).textContent())
    // }


})
