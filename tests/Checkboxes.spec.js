const {test, expect}=require('@playwright/test')
test ('Checkboxes',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
 //single checkbox
 await page.locator("//input[@id='sunday']").check();
 expect(await page.locator("//input[@id='sunday']")).toBeChecked()
 expect(await page.locator("//input[@id='sunday']").isChecked()).toBeTruthy();
  expect(await page.locator("//input[@id='monday']").isChecked()).toBeFalsy();


 await page.waitForTimeout(5000);

//multiple checkboxes 
const checkboxes=["//input[@id='sunday']",
    "//input[@id='monday']",
    "//input[@id='saturday']"
];
for (const locator  of checkboxes)//select for multiple checkboxes
{
await page.locator(locator).check();
}
for (const locator  of checkboxes)//unselect for multiple checkboxes
{
 if(await page.locator(locator).isChecked())  {

await page.locator(locator).uncheck();
}
}
await page.waitForTimeout(5000);


 




})