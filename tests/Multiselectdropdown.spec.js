const {test, expect}=require('@playwright/test')
test("Dropdowns",async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
await page.selectOption('#colors'['Blue','Yellow'])
await page.waitForTimeout(5000);


})