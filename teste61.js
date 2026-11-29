const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=vm.createContext({console});ctx.window=ctx;
for(const f of ['engine41.js','frame50.js','design56.js','design57.js','design58.js','agents59.js','release60.js','cad32.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f});
assert.equal(vm.runInContext('typeof require',ctx),'undefined');
const test=fs.readFileSync(__dirname+'/teste60.js','utf8');
ctx.assert=assert;ctx.p=JSON.parse(fs.readFileSync(__dirname+'/aguas-lindas-fixture-v62.json','utf8'));ctx.global=ctx;
vm.runInContext('const A=ECA59,R=EC60,CAD=ECCAD32;'+test.slice(test.indexOf('const o=')),ctx);
console.log('V6.1 OK: módulos executados em contexto sem require/module, como scripts clássicos no navegador.');
