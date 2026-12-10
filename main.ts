f=require('fs'),i=f.readdirSync('/input')[0],a=f.readFileSync('/input/'+i,'utf8').split('\n'),r=[],o='/output/'+i.slice(0,-3)+'.out'
for(k=1;k<=+a[0];k++)r.push(a[k].replace(/(.)\1*/g,(m,c)=>m.length+c))
f.mkdirSync('/output',{recursive:!0,mode:0o755}),f.chmodSync('/output',0o755),f.writeFileSync(o,r.join('\n')),f.chmodSync(o,0o644)
