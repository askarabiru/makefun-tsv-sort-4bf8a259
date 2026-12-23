import e from"fs"
let{MAKEFUN_INPUT_DIR:a="/input",MAKEFUN_OUTPUT_DIR:b="/output"}=process.env,c=r=>r.split`\t`[1].replace(/\d+/g,s=>"9".repeat((s=""+BigInt(s)).length)+"0"+s)
e.readdirSync(a).map(n=>e.writeFileSync(b+"/"+n.slice(0,-2)+"out",(e.readFileSync(a+"/"+n)+"").slice(0,-1).split`\n`.sort((x,y)=>c(x)<c(y)?-1:c(x)>c(y)).join`\n`+"\n"))