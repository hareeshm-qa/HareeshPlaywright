const {test, expect} = require('@playwright/test')

test('test1@sanity', async () => {
    console.log("Test 1 body executed");
})

test('test2@sanity', async () => {
    console.log("Test 2 body executed");
})

test('test3@reg', async () => {
    console.log("Test 3 body executed");
})

test('test4@reg', async () => {
    console.log("Test 4 body executed");
})

test('test5@sanity@reg', async () => {
    console.log("Test 5 body executed");
})