const fs=require('node:fs'),path=require('node:path'),Module=require('node:module')
const root=process.cwd(),lib=root+'/node_modules/dstatus',file=lib+'/lib/theme-check.js'
const m=new Module(file)
m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(fs.readFileSync(file,'utf8')+'\nmodule.exports.skyHarness=startDistHarness;',file)
module.exports=async fn=>{
const host=await m.exports.skyHarness(root,require(root+'/manifest.json'),lib+'/theme-sdk-bundle')
const browser=await require('playwright-core').chromium.launch({executablePath:process.env.DSTATUS_CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']})
try{await fn(browser,host.url)}finally{await browser.close();await host.close()}
}
