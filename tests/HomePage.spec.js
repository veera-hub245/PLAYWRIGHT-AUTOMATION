const {test , expect} = require('@playwright/test');
const { title } = require('process');
test('Home Page',async({page}) =>{
   
   await page.goto('https://testnp.suzukiconnect.com/home')
   const pageURL = page.url();
  
    await expect (page).toHaveTitle('Suzuki Connect')
  

})
