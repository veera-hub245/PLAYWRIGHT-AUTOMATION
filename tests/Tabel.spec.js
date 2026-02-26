const {test, expect}=require('@playwright/test')
test('Nestedframes',async ({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table =await page.locator("#productTable")

    const columns=await table.locator('thead tr th')

    await console.log("Number of columns:", await columns.count())

   await expect(await columns.count()).toBe(4)

    const rows=await table.locator('tbody tr')

    await console.log("Number of rows:", await rows.count())

    await expect(await rows.count()).toBe(5)

    //select checkbox for product4
    
    //const matchedRow=rows.filter({
      //  has: page.locator('td'),
       // hasText : 'Smartwatch'
    
    //})
//await matchedRow.locator('input').check()
//select multiple for reusable 
await selectProduct(rows, page, 'Smartwatch')
await selectProduct(rows, page, 'Smartphone')
await selectProduct(rows, page, 'WirelessEarbuds')
})

await page.waitForTimeout(3000)

async function selectProduct(rows, page, name)
{
    const matchedRow=rows.filter({
        has: page.locator('td'),
       hasText : 'name'
       

    })
    await page.waitForTimeout(3000)
}



