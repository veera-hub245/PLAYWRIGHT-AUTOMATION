const {test , expect}= require('@playwright/test')
test('screenshot', async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    await page.screenshot({ path:'tests\Screenshots'+Date.now()+'HomePage.png'})


})

test('Full screenshot', async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    await page.screenshot({ path:'tests\Screenshots'+Date.now()+'FullPage.png', fullPage:true})


})
test.only('Samsung screenshot', async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    await page.locator("//div[@id='tbodyid']//div[1]//div[1]//a[1]").screenshot({ path:'tests\Screenshots'+Date.now()+'Samsung.png'})


})
