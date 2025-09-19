import { test, expect } from '@playwright/test';


test('Home page test', async ({ page }) => {
  //Login
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click(); 

  // home page
  const products = await page.$$('.hrefch');
  await expect(products).toHaveLength(9);

  //Logout
  await page.getByRole('link', { name: 'Log out' }).click();
});

test('Cart page test', async ({page}) => {
  
  //Login
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click(); 

  // Cart
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  page.on('dialog', async dialog => {
    await expect(dialog.message()).toContain('Product added.');
    await dialog.accept();
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();

  //Logout
  await page.getByRole('link', { name: 'Log out' }).click();
})