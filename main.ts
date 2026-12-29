const s=require('fs'),e=process.env,d=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',f=s.readdirSync(d).find(x=>x.endsWith('.in'));
s.mkdirSync(o,{recursive:true});s.writeFileSync(o+'/'+f.slice(0,-3)+'.out',(''+s.readFileSync(d+'/'+f)).replace(/([^\n])([^\n])/gu,'$2$1'))
