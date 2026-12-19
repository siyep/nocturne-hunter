require('./harness.cjs')(async(b,url)=>{
for(const colorScheme of ['dark','light'])for(const width of [1440,390]){
 const vals=[]
 for(let i=0;i<5;i++){
 const p=await b.newPage({colorScheme,viewport:{width,height:width===390?844:900}})
 await p.addInitScript(()=>{window.lcp=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.lcp=e.startTime}).observe({type:"largest-contentful-paint",buffered:true})})
 await p.goto(url,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('.post')
 await p.waitForFunction(()=>document.querySelector('.art img:last-child').naturalWidth>0&&document.querySelector('.hunter').naturalWidth>0&&lcp>0)
 await p.waitForTimeout(550)
 vals.push(await p.evaluate(()=>lcp))
 await p.close()
 }
 console.log(colorScheme,width,vals,'median',vals.slice().sort((a,b)=>a-b)[2])
}})
