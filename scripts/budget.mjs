import {readFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
let js=0,css=0
for(const f of readdirSync('dist/assets')){
 const buf=readFileSync('dist/assets/'+f),size=gzipSync(buf).length
 console.log(f,buf.length,size)
 if(f.endsWith('.js')) js+=size
 if(f.endsWith('.css')) css+=buf.length
}
assert(js>0 && js<=95000 && css>0 && css<=22000)
for(const f of readdirSync('dist/art')){
 const size=readFileSync('dist/art/'+f).length
 assert(size<=(f.includes('mini')?2000:f.includes('sm')?12000:80000),f)
}
