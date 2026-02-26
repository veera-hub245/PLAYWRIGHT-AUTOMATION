const{test, expect}=require ('@playwright/test')
test('Builtin methods',async({page})=>{
await page.goto('https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5btdo4jz30_e&adgrpid=155259815433&hvpone=&hvptwo=&hvadid=674842289425&hvpos=&hvnetw=g&hvrand=1265493989627249749&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9184631&hvtargid=kwd-105198719&hydadcr=5652_2359469&gad_source=1')
const logo=await page.getByAltText('sc-logo')
await expect(logo).toBeVisible();


})