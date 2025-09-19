const {test, expect} = require('@playwright/test')

test('date handling', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const date = '20';
    const month = 'August'
    const year = '2026';
    await page.waitForTimeout(3000)

    await page.locator('#datepicker').click();

        

    while(true){

        const currentMonth = await page.locator('.ui-datepicker-month').textContent();
        const currentYear = await page.locator('.ui-datepicker-year').textContent();

        if(currentYear == year &&  currentMonth == month){
            break;
        }

        await page.locator("[data-handler='next'] span").click();
    }

    const dates =await page.$$("table.ui-datepicker-calendar tbody tr td a");

    for (let day of dates){
         let dayValue = await day.textContent();
        if(dayValue == date){
            await day.click();
        }
    }

    await page.waitForTimeout(2000);
})