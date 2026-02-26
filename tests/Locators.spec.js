import {test, expect} from '@playwright/test'
test('Locators', async ({page})=>{
    await page.goto("https://www.demoblaze.com/")
    //click on login button 
    //page.locator('login_btn').click()
    await page.click('id=login2')
    //provide values through css
   // await page.locator('#loginusername').fill('SravaniA')
    await page.fill('#loginusername','SravaniA')
    await page.fill('#loginpassword','Veerra@123')
    await page.click("//button[normalize-space()='Log in']")

   const logoutlink=await page.locator("//a[@id='logout2']")
   await expect(logoutlink).toBeVisible()
})

