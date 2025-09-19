import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://techsource-preprod.computacenter.com/en/login');
  await page.getByPlaceholder('This could be your email').click();
  await page.getByPlaceholder('This could be your email').fill('533@hmsonata.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('0');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByText('Accept and Close').click();
  await page.goto("https://techsource-preprod.computacenter.com/ez/Catalog/Accessories/System-Accessories/Screen-Filters-and-Protection/3M-Gold-Privacy-Filter-for-15-4%22-Laptops-16%3A10-with-COMPLY---notebook-privacy-filter/p/3891816");
  await page.getByRole('button', { name: 'Add to basket' }).click();
  await page.getByRole('link', { name: 'Checkout' }).click();
  await page.getByRole('button', { name: 'Checkout' }).first().click();
});