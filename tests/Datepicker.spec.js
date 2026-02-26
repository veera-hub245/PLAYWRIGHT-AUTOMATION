const{ test , expect}= require('@playwright/test');
const { availableParallelism } = require('os');
 test("Date Picker", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const year="2025"
    const month="March"
    const date="15"
    await page.locator('#datepicker').click()
    while(true){
        const currentyear= await page.locator('.ui-datepicker-year').textContent()
        const currentmonth=await page.locator('.ui-datepicker-month').textContent()
    
    if (currentyear== year && currentmonth==month)
        {
        break;
    }
    //await page.locator('[title="Next"]').click()
    await page.locator('[title="Prev"]').click()
    }
    

    //date selection using loop 
    const dates=await page.$$("//a[@class='ui-state-default']")
    /*for(const dt of dates)
    {
        if(await dt.textContent()==date){
            await dt.click();
            break;
        }
    }*/

        //date selection direct 
        await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
    await page.waitForTimeout(5000)
 });