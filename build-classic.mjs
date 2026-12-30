// Build a classic browser script from the small controlled ESM source graph.
// Avoids file:// module restrictions for downloaded previews while keeping editable source.
import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'js');
const names=['storage','config','data','locale','booking','app'];
let bundle='/* Generated from js/*.js by scripts/build-classic.mjs */\n(()=>{"use strict";\n';
for(const name of names){
 let src=readFileSync(resolve(root,name+'.js'),'utf8');
 const exports=[...src.matchAll(/^export\s+(?:const|let|var|function)\s+(\w+)/gm)].map(x=>x[1]);
 src=src.replace(/^import\s+\{([^}]+)\}\s+from\s+['"]\.\/(\w+)\.js['"];?\s*$/gm,(_,bindings,dep)=>{
   if(!names.includes(dep)||names.indexOf(dep)>=names.indexOf(name))throw new Error('Unknown dependency: '+dep);
   return 'const {'+bindings+'}=module_'+dep+';';
 }).replace(/^export\s+(?=(?:const|let|var|function)\s)/gm,'');
 if(/^\s*(import|export)\s/m.test(src))throw new Error('Unsupported module syntax in '+name);
 bundle+='const module_'+name+'=(()=>{\n'+src+'\nreturn {'+exports.join(',')+'};\n})();\n';
}
bundle+='})();\n';
writeFileSync(resolve(root,'app.bundle.js'),bundle);
