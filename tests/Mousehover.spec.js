const {test , expect}=require ('@playwright/test')
test ("Mouse hover",async({page})=>{
    await page.goto("https://www.flipkart.com/")


    const fashion=await page.locator("//div[@class='CJ8XRW']")
    const top=await page.locator("//a[@class='Y8tmCc sjBVz_']")

     await fashion.hover()
     await top.hover()

     await page.waitForTimeout(3000)

});