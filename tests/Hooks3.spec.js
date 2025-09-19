import { test, expect } from '@playwright/test';

let page;

test.beforeAll(async ({browser}) =>{

   page = await browser.newPage();
  //Login
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click(); 
})

test.afterAll(async () =>{
  //Logout
  await page.getByRole('link', { name: 'Log out' }).click();
})

test('Home page test', async () => {
  
  // home page
  await page.locator('.hrefch').first().waitFor();
  const products = await page.$$('.hrefch');
  await expect(products).toHaveLength(9);
  
});

test('Cart page test', async () => {

  // Cart
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  page.on('dialog', async dialog => {
    await expect(dialog.message()).toContain('Product added.');
    await dialog.accept();
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();

})