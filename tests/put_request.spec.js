const { test, expect } = require('@playwright/test')
const postRequestBody = require('../tests/APIfiles/post_request_body.json');
const putRequestBody = require('../tests/APIfiles/put_rquest_body.json');

test("Booking GET request to get existing user", async ({ request }) => {
    // Create New User
    const postResponce = await request.post("/booking", {
        data: postRequestBody
    })

    console.log("=====POSt user creation responce=====");

    const postResponceBody = await postResponce.json();
    console.log(postResponceBody)

    await expect(await postResponce.ok()).toBeTruthy();
    await expect(await postResponce.status()).toBe(200);

    const bId = await postResponceBody.bookingid;
    console.log("Booking ID : " + bId)

    expect(await postResponceBody.booking).toHaveProperty("firstname", "Hareesh");

    // Get the same user 
    const getResponce = await request.get(`/booking/${bId}`);

    console.log("=====GET existing user responce=====");

    const gerResponceBody = await getResponce.json();
    console.log(gerResponceBody);

    expect(getResponce.ok()).toBeTruthy();
    expect(getResponce.status()).toBe(200);
    const sText = getResponce.statusText();
    console.log("Status Text : " + sText);

    // Creating token
    const postTokenResponce = await request.post("/auth", {
        data: {
            "username": "admin",
            "password": "password123"

        }
    })

    const postTokenResponceBody = await postTokenResponce.json();
    console.log(postTokenResponceBody)

    const TokenNumber = await postTokenResponceBody.token;
    console.log("Token Number : " + TokenNumber)

    // Create PUT request
    const putResponce = await request.put(`/booking/${bId}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${TokenNumber}`
        },
        data: putRequestBody
    });
    console.log("=========PUT responce body==========")

    const putResponceBody = await putResponce.json();
    console.log(putResponceBody)
})