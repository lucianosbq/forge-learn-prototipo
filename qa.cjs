const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const storage = new Map();
const nodes = new Map();
const node = id => {
  if (!nodes.has(id)) nodes.set(id, { innerHTML:'', textContent:'', value:'', focus(){}, setAttribute(){}, classList:{toggle(){},contains(){return false}} });
  return nodes.get(id);
};
const sandbox = {
  console, Date, setTimeout:()=>1, clearTimeout(){}, confirm:()=>true,
  localStorage:{getItem:k=>storage.get(k) || null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
  document:{createElement:()=>({}), head:{appendChild(){},append(){}}, documentElement:{dataset:{}}, getElementById:node, querySelector:()=>null, addEventListener(){}, activeElement:null},
  location:{hash:'',pathname:'/',replace(){}}, history:{pushState(){}},
  URL, Blob, FormData, scrollTo(){}, addEventListener(){}, navigator:{}
};
sandbox.window=sandbox;
vm.createContext(sandbox);
for (const file of ['app.js','student.js','community.js','admin.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),sandbox,{filename:file});
}
vm.runInContext(`
 let result=[];
 for (const [id, route] of routes) {
   navigate(id);
   const html=document.getElementById('app').innerHTML;
   if(!html.includes('id="content"') || html.includes('undefined') || html.length<250) throw Error('Tela incompleta: '+id);
   result.push(id);
 }
 for(const [role,menu] of Object.entries(groups)) {
   for(const [group,items] of menu) for(const [id] of items) {
     if(!routes.has(id)) throw Error('Destino ausente '+id);
   }
 }
 save();
 globalThis.result=result;
`,sandbox);
assert(sandbox.result.length>=40);
assert.equal(new Set(sandbox.result).size,sandbox.result.length);
assert(storage.size===1);
console.log('Rotas renderizadas:',sandbox.result.length,sandbox.result.join(', '));
