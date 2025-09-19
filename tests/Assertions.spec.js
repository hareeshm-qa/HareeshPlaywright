const {test, expect} = require('@playwright/test')

test('Assertions testing', async ({page}) =>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    const nameElement = await page.locator("#name");
    const maleElement = await page.locator("#male");

    await expect(nameElement).toBeVisible();
    await expect(nameElement).toBeEmpty();
    await expect(nameElement).toBeEditable();
    await expect(nameElement).toBeEnabled();

    // await expect(page).toHaveTitle("Automation Testing Practice");

    // await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");

    // await nameElement.fill("Hareesh");

    // await maleElement.click();

    // await expect(maleElement).toBeChecked();

    // await expect(await page.locator("#female").isChecked()).toBeFalsy();

    // console.log(await page.locator(".form-group label").first().textContent())

    // const dropdownOptions = await page.$$("#country option");
    // // await expect(dropdownOptions.length).toBe(10);
    // // //console.log(await dropdownOptions.length);

    // // await page.locator('#country').selectOption({label : 'Canada'});
    // // await page.waitForTimeout(2000);
    // // await page.locator('#country').selectOption('Germany');
    // // await page.waitForTimeout(2000);
    // // await page.locator('#country').selectOption({value : 'uk'});
    // // await page.waitForTimeout(2000);
    // // await page.locator('#country').selectOption('japan');
    // // await page.waitForTimeout(2000);
    // // await page.locator("#country").selectOption({index : 9})
   
    // const options = await page.locator("#country option");
    // await expect(options).toHaveCount(10);
    // // const options = await page.$$('#country option');
    // // await expect(options.length).toBe(10);
    // const optionsText = await page.locator('#country').textContent();
    // console.log(optionsText);
    // await expect(optionsText.includes("India")).toBeTruthy();

    // const options1 = await page.$$('#country option');
    // let ddstatus = false;
    // let expectText = 'France';

    // for (let option of options1){
    //     let text = await option.textContent()
    //     text = text.trim();
    //     if(text.includes(expectText)){
    //         await page.selectOption('#country', text)
    //         break;
    //     }
    // }

        page.on('dialog', async dialog => {
            expect(dialog.type()).toContain('prompt');
            expect(dialog.message()).toContain('Please enter your name:');   
            await page.waitForTimeout(2000);
            await dialog.accept('Hareesh');
        })
        await page.locator("#promptBtn").click();

    await page.waitForTimeout(2000);

})

test('auto suggestions', async ({page}) => {
    await page.goto("https://demo.automationtesting.in/AutoComplete.html");

    await page.locator("//input[@id='searchbox']").pressSequentially("afgha", {delay : 150});

    await page.waitForSelector("//ul[@id='ui-id-1']//a");

    const filterOptions = await page.$$("//ul[@id='ui-id-1']//a");

    for(let option of filterOptions) {
        let value = await option.textContent();
        if(value.includes("Afghanistan,ivvv")) {
            await option.click();
            break;
        }
    }

    await page.waitForTimeout(2000);
})