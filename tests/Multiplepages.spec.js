const{test, expect , chromium} = require ('@playwright/test');
test('Multiple pages', async()=>{

    const broswer= await chromium.launch()
    const context =await broswer.newContext()
    
    const page1=await context.newPage()
    const page2=await context.newPage()
    


})