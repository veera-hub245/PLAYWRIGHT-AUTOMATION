const {test, expect}=require('@playwright/test')
test.skip('Alert with ok',async ({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/")
    //enabling alert handling 
    page.on('dialog', async dialog=>{
        expect (dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept();

    })
await page.click("//button[@id='alertBtn']")
 await page.waitForTimeout(5000)



});
test.skip('Conformation with ok & Cancel',async ({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/")
    //enabling alert handling 
    page.on('dialog', async dialog=>{
        expect (dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept(); // for using close the function 
        //await dialog.dismiss();for dismiss 

    })
await page.click("//button[@id='confirmBtn']")
await expect (page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
 await page.waitForTimeout(5000)
});
test('prompt with ok & Cancel',async ({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/")
    //enabling alert handling 
    page.on('dialog', async dialog=>{
        expect (dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')

        await dialog.accept('Sravani'); // for using ok the function 
        //await dialog.dismiss();for cancel 

    })
await page.click("//button[@id='promptBtn']")
await expect (page.locator("(//p[@id='demo'])[1]")).toHaveText('Hello Sravani! How are you today?')
 await page.waitForTimeout(5000)
});