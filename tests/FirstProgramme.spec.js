const {test, expect} = require('@playwright/test');

test('Launch and verify Title', async ({browser})=> {
     const conText = await browser.newContext();
        const page = await conText.newPage();
     await page.goto("https://www.demoblaze.com/");
     console.log(await page.url());
      console.log(await page.title());
    await  expect(page).toHaveTitle("STORE");
    await  expect(page).toHaveURL("https://www.demoblaze.com/");
    await page.locator("//a[@id='login2']").click();
    await page.locator("//input[@id='loginusername']").fill("Hareesh");
    await page.locator("//input[@id='loginpassword']").fill("Hareesh");
    await page.locator("//button[text()='Log in']").click();
})

test('Google test', async ({page})=> {
  await page.goto("https://www.google.com/");
})

test('Google test1', async ({page})=> {
  await page.goto("https://www.google.com/");
})