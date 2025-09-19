import { test, expect } from '@playwright/test'

test.beforeAll('before all', async () => {
    console.log(Date.now())
    console.log('This is before all')
})
test.afterAll('after all', async () => {
    console.log('This is after all')
})
test.beforeEach('before each', async () => {
    console.log('This is before Each')
})
test.afterEach('after each', async () => {
    console.log('This is after each')
})

test.describe('This is group 1', async () => {
    test('Test 1', async () => {
        console.log("This is test 1");
    })
    test('Test 2', async () => {
        console.log("This is test 2");
    })
})

test.describe('This is group 2', async () => {
    test('Test 3', async () => {
        console.log("This is test 3");
    })
    test('Test 4', async () => {
        console.log("This is test 4");
    })
})


