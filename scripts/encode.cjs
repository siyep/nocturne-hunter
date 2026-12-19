const sharp=require('sharp')
;(async()=>{for(const mode of ['night','day']){
const img=sharp('original/'+mode+'.png')
for(const [s,w,quality] of [['sm',768,45],['lg',1728,55],['mini',96,36]]){
const result=await img.clone().resize(w).avif({quality,effort:5}).toFile('public/art/'+mode+'-'+s+'.avif')
console.log(mode,s,result.size)
}
await img.clone().resize(2048).webp({quality:89}).toFile('companion/'+mode+'.webp')
}})()
;(async()=>{for(const [s,w,quality] of [['sm',360,45],['lg',920,54],['mini',96,31]]){
await sharp('original/watch.png').resize(w).avif({quality,effort:5}).toFile('public/art/watch-'+s+'.avif')
}})()
