const {test, expect} =require('@playwright/test')

test('Rahul Shetty application Test', async ({browser}) => {
    const conText = await browser.newContext();
    const page = await conText.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator("#username").fill('Hareesh');
    await page.locator("[type='password']").fill('learning');
    await page.locator("//input[@id='signInBtn']").click();
    let errorText = await page.locator("[style*='block']").textContent();
     // errorText = errorText.trim();
    console.log(errorText);

    await page.locator("#username").fill("");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("//input[@id='signInBtn']").click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body a").last().waitFor();
    const firstElementName = await page.locator(".card-body a").allTextContents();
    
    for (let ref of firstElementName){
        console.log(ref);
    }
})

test('Dorp & Radio Test', async ({browser}) => {

     const context = await browser.newContext();
    const page  = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');   
    const content = await page.$$("[data-style*='btn-info'] option");
      
    for (const options of content){
       let value = await options.textContent();

        if ( value =='Teacher'){
            await page.locator("[data-style*='btn-info']").selectOption(value);
            //page.waitForTimeout(5000);
        }   
     }
    await page.waitForTimeout(4000);
})

test('Radio & checkbox', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator("[value='radio2']").check();
    
    await expect(await page.locator("[value='radio2']").isChecked()).toBeTruthy();

    await expect(await page.locator("[value='radio1']").isChecked()).toBeFalsy();

    await page.locator("#checkBoxOption3").click();

    await expect(await page.locator("#checkBoxOption3")).toBeChecked();
    await page.waitForTimeout(2000);

    await page.locator("#checkBoxOption3").uncheck();

     expect(await page.locator("#checkBoxOption3").isChecked()).toBeFalsy();

})

test('Drop down handling', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://demoqa.com/select-menu');   
    const dropdown = page.locator("#oldSelectMenu");
    const dropdownElements = page.locator("#oldSelectMenu option");
    await dropdown.selectOption("Purple");
    
    await page.waitForTimeout(1000);
    await dropdown.selectOption("9");
    await page.waitForTimeout(1000);
    await dropdown.selectOption({index : 1});
    await page.waitForTimeout(1000);
     await dropdown.selectOption({label : 'Green'});
    await page.waitForTimeout(1000);

    // await expect(dropdownElements).toHaveCount(11);
    // const content = await dropdownElements.textContent()
    // // expect(content.includes("Green")).toBeTruthy();
    // console.log(content);
    
    const options = await page.$$("#oldSelectMenu option");
    await expect(options.length).toBe(11);
    for (let i =0; i<options.length; i++){
        let element = options[i]
        let ele_Value = await element.textContent();
        console.log(ele_Value);
    }
   
})

test("Multiple tab", async ({browser}) => {
    const context = await browser.newContext();
    const page =await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page.locator('.blinkingText')).toHaveAttribute('class', 'blinkingText');

    const [newPage] = await Promise.all([
     context.waitForEvent('page'),
     page.locator('.blinkingText').click()
    ])

    const content1 = await newPage.locator("[class*=red]").textContent();
    
    let s_content = content1.split('@')
    let s_email = s_content[1].split(' ')
    let email = s_email[0]
   // console.log(email)

  await page.locator('#username').fill(email);

  const expectedValue = await page.locator('#username').inputValue();
  console.log(expectedValue);

})