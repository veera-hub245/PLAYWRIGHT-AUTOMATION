const {test, expect}=require('@playwright/test')
test('Frames',async ({page})=>{
    
    await page.goto("https://ui.vision/demo/webtest/frames/")

    //total frames 
    const allframes=await page.frames()
    console.log("Number of frames:", allframes.length)
    //approach1
   // const frame=await page.frame('name');/if name is present 
   //const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
   //await frame1.fill("[name='mytext1']",'Hello');


});