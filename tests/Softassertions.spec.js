const{test, expect}=require('@playwright/test')
test ("Softassertions",async ({page})=>{
    await page.goto("https://www.demoblaze.com/")
    await expect.soft(page).toHaveTitle("STORE1")
    await expect.soft(page).toHaveURL("https://www.demoblaze.com/")
    await expect.soft(page.locator('.navbar-brand')).toBeVisible();

})