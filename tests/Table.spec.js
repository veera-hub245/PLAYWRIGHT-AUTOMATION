const {test, expect}= require('@playwright/test')
test('Table', async({page})=>{
    await page.goto('https://qanp.marine.suzukiconnect.com/')
    await page.locator('#login_userId').fill('stest')
    await page.locator('#login_password').fill('123456')
    await page.locator('#login_dealerNo').fill('533491')
    await page.getByRole('button').click()
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'Service' }).click();
    await page.waitForTimeout(3000)

    await page.getByRole('button', { name: 'Warranty Claims' }).click();
    await page.waitForTimeout(3000)
    await page.getByRole('link', { name: 'Delete Claim' }).click();
    await page.waitForTimeout(3000)

    const table =await page.locator("#rowgroup")

    const columns=await table.locator('thead tr th div div span')

    await console.log("Number of columns:", await columns.count())

   await expect(await columns.count()).toBe(9)

    const rows=await table.locator('tbody tr td td')

    await console.log("Number of rows:", await rows.count())

    await expect(await rows.count()).toBe(1)


})
    

   
