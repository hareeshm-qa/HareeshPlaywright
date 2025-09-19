import {test, expect} from '@playwright/test'

test("Test 1", async () => {
    console.log("This is from Test1");
})

test.only("Test 2", async ({page}) => {
    //test.slow();
    test.setTimeout(7000);
   await page.goto("https://testautomationpractice.blogspot.com/");
})

test("Test 3", async () => {
    console.log("This is from Test3");
})