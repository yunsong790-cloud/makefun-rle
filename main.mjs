import fs from 'fs';
const g=fs.globSync('/input/*');
const d=(g.length?fs.readFileSync(g[0],'utf8'):fs.readFileSync(0,'utf8')).split('\n');
const t=+d[0],o=[];
for(let i=1;i<=t;i++){const s=d[i]||'';let r='',c=1;
for(let j=1;j<=s.length;j++){if(j<s.length&&s[j]===s[j-1])c++;else if(j){r+=c+s[j-1];c=1;}}
o.push(r);}
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+(g.length?g[0].split('/').pop().replace(/\.in$/,'.out'):'out'),o.join('\n'));
