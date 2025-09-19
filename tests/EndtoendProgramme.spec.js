const {test, expect} = require('@playwright/test');

test('End to end programme of rahul app', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const products = await page.locator('#products .card-body');
    const expectedProduct = 'IPHONE 13 PRO';
    await page.locator("#userEmail").fill('anshika@gmail.com');
    await page.locator('#userPassword').fill('Iamking@000');
    await page.locator('#login').click();

    await products.first().waitFor();
    const productsName = await products.locator('b').allTextContents();
    const counts = await products.count();
    //console.log(counts);

    for (let i=0; i<counts; i++){
        if(await products.nth(i).locator('b').textContent() === expectedProduct){
            await products.nth(i).locator('text= Add To Cart').click();
                        break;
        }

    }

    await page.locator('[routerlink*=cart]').click();
    await page.locator('.cartSection h3').waitFor();
    const productFindInCart = await page.locator('.cartSection h3').isVisible();
    //console.log(productFindInCart);
    //await page.pause();
    await expect(productFindInCart).toBeTruthy();

    await page.locator(".subtotal .btn").click();

    await page.locator(".small .ddl").first().selectOption({label:"03"});
    await page.locator(".small .ddl").last().selectOption({label:"26"});
    await page.locator(".small .txt").first().fill("222");
     await page.locator(".small .txt").last().fill("rahulshettyacademy");
     await  page.locator('[type=submit]').click();
     await page.waitForTimeout(3000);
     await page.locator(".field .txt").nth(2).fill('Hareesh');

    await expect(await page.locator('.small p')).toHaveText('* Coupon Applied');
    await expect(await page.locator('.mt-5 label')).toHaveText('anshika@gmail.com');

    await page.locator("[placeholder*='Country']").pressSequentially('ind', {delay:200});

    const filteredList =  page.locator('.ta-results').first();
    await filteredList.waitFor();

    const filteredCount = await filteredList.locator('button').count();

    for(let i =0; i<filteredCount; i++){
        const text = await filteredList.locator('button').nth(i).textContent();
        if(text ===' India'){
            await filteredList.locator('button').nth(i).click();
            break;

        }
    }

    await page.locator(".action__submit").click();

    await page.locator(".hero-primary").waitFor();

    await expect( page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");

    let OrderID = await page.locator(".em-spacer-1 label").last().textContent();

     OrderID =OrderID.split(" ")[2]

    console.log("The OrderId is : "+ OrderID)

    await page.locator("[routerlink='/dashboard/myorders']").first().click();
    await page.locator("tbody").waitFor();
    const rows =  page.locator('tbody tr');

    for (let i =0; i<await rows.count(); i++){

        let orderNumber = await rows.nth(i).locator('th').textContent();
        if(orderNumber === OrderID){
            await rows.nth(i).locator("[tabindex='0']").click();
            break;
        }
    }

    await page.locator(".email-container .email-title").waitFor();
    await expect( page.locator(".email-container .email-title")).toHaveText(' order summary ');
    await expect(page.locator(".row .-main")).toHaveText(OrderID);

    
})