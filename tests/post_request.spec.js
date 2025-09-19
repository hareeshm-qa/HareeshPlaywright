const { test, expect } = require('@playwright/test')
const postRequestBody = require('../tests/APIfiles/post_request_body.json');

test("Booking post request to create user", async ({ request }) => {
    const postResponce = await request.post("/booking", {
        data: postRequestBody
    })

    const postResponceBody = await postResponce.json();
    console.log(postResponceBody)

    await expect(await postResponce.ok()).toBeTruthy();
    await expect(await postResponce.status()).toBe(200);

    const bId = await postResponceBody.bookingid;
    console.log(bId)

    expect(await postResponceBody.booking).toHaveProperty("firstname","Hareesh");
})