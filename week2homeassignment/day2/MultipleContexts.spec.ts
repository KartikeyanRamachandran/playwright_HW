import test, { chromium, webkit } from "@playwright/test";

test('Launch RedBus.in in Edge browser and verify URL and Page Title', async()=>{
    let browser = await webkit.launch();
    let browserContext = await browser.newContext() 
    let page = await browserContext.newPage()

    await page.goto('https://www.redbus.in/')
    await page.waitForTimeout(3000)
    console.log(`URL of the current page is :: ${page.url()}`)
    console.log(`Title of the current page is :: ${await page.title()}`)

})

test('Launch Flipkart in Edge browser and verify URL and Page Title', async()=>{
    let browser = await chromium.launch({channel: 'msedge'})
    let browserContext = await browser.newContext() 
    let page = await browserContext.newPage()

    await page.goto('https://www.flipkart.com/')
    await page.waitForTimeout(3000)
    console.log(`URL of the current page is :: ${page.url()}`)
    console.log(`Title of the current page is :: ${await page.title()}`)

})