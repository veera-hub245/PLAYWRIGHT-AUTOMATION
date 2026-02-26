const {test, expect}=require('@playwright/test')
test('Dropdown',async ({page})=>{
    //muliple ways to select the dropdown 
    await page.goto("https://testautomationpractice.blogspot.com/")
   // await page.locator("#country").selectOption({label:'India'}); label/visible text
    //await page.locator("#country").selectOption('India'); visible text
    //await page.locator("#country").selectOption({value:'India'}); by using value
    //await page.locator("#country").selectOption({Index: 2}); //by using index 
   // await page.selectOption("#country", 'India'); // by text 

   //Assertions 
   //1Check number of values in the dropdown 
   //const options=await page.locator('#country option')
   //await expect(options).toHaveCount(10)

   //2check number of values in the dropdown approch 2 
  //const options= await page.$$('#country option')
  //console.log("Number of Options: ",options.length)
 // await expect(options.length).toBe(10);

 //3Need to check presence of value in the dropdown or not 
 //const content =await page.locator('#country').textContent()
 //await expect (content.includes('India')).toBeTruthy();

//4Need to check presence of value in the dropdown by using loop statements 
//const options= await page.$$('#country option')
//let status=false;
//for (const option of options){
    //console.log(await option.textContent())
   // let value=await option.textContent();
   // if(value.includes('France'))
    //{
       // status=true;
       // break;
   // }
//}
//expect(status).toBeTruthy();

//select the option by using looping statements 
const options= await page.$$('#country option')
//let status=false;
for (const option of options){
    //console.log(await option.textContent())
    let value=await option.textContent();
    if(value.includes('France'))
    {
       await page.selectOption("#country", value); 
        break;
    }
}



    await page.waitForTimeout(5000)

})