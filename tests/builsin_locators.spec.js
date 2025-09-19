import {test, expect} from '@playwright/test'

test("Built In locators", async ({page}) =>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel('Student').click();
    await page.getByLabel('Gender').selectOption("Female");
    await page.getByPlaceholder("Password").fill("Admin7657");
    await page.getByRole("button", {value : 'Submit'}).click();

    const expectedmessage = await page.getByText('Success! The Form has been submitted successfully!.').isVisible();

    await expect(expectedmessage).toBeTruthy();
})

test('Drop Down testing', async({page})=> {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const dropdown = await page.locator("#country");
    
    await dropdown.selectOption({index:5})

    await page.waitForTimeout(2000);
})