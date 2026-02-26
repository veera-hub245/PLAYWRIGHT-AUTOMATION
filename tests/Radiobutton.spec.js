const{test, expect}=require('@playwright/test')
test('Radiobutton',async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

await page.locator("//input[@id='male'][contains(@id,'male')]").check();

await expect(await page.locator("//input[@id='male'][contains(@id,'male')]").isChecked()).toBeTruthy();
await expect(await page.locator("//input[@id='female'][contains(@id,'female')]").isChecked()).toBeFalsy();

await page.waitForTimeout(5000);



})