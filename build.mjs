// Packs every module of the card into one small file, src/card.min.js, and writes its name into index.html.
// Run it after every change in src/, lib/ or three/:   bun build.mjs
// The page loads only that file. To try the modules unpacked, open index.html?export as before, or serve dev.html.
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const root=import.meta.dir;
// Only the parts of three.js that the card names are packed, not the whole library.
const names=new Set();for await(const f of new Bun.Glob('{src,lib}/**/*.{js,mjs}').scan(root)){if(f.endsWith('.min.js'))continue;const s=readFileSync(root+'/'+f,'utf8');
 for(const m of s.matchAll(/\b(?:T|THREE)\.([A-Z]\w*)/g))names.add(m[1]);for(const m of s.matchAll(/import\s*\{([^}]*)\}\s*from\s*'three'/g))for(const n of m[1].split(','))if(n.trim())names.add(n.trim().split(/\s+as\s+/)[0])}
const all=await import(root+'/three/three.module.js'),used=[...names].filter(n=>n in all).sort();
const out=await Bun.build({entrypoints:[root+'/src/main.js'],target:'browser',format:'esm',minify:true,plugins:[{name:'map',setup(b){
 b.onResolve({filter:/^three$/},a=>a.importer.includes('/three/')?{path:root+'/three/three.module.js'}:{path:'used',namespace:'three'});
 b.onLoad({filter:/.*/,namespace:'three'},()=>({contents:`export {${used}} from ${JSON.stringify(root+'/three/three.module.js')}`,loader:'js'}));
 b.onResolve({filter:/^papercraft\//},a=>({path:root+'/'+a.path.slice('papercraft/'.length)}))
}}]});
if(!out.success){console.error(out.logs.join('\n'));process.exit(1)}
const code=await out.outputs[0].text(),mark=Bun.hash(code).toString(16).slice(0,8);
writeFileSync(root+'/src/card.min.js',code);
const page=readFileSync(root+'/index.html','utf8').replace(/card\.min\.js(\?v=\w+)?/g,'card.min.js?v='+mark);writeFileSync(root+'/index.html',page);
console.log('src/card.min.js',Math.round(code.length/1000)+' kB,',Math.round(gzipSync(code).length/1000)+' kB over the wire, v='+mark);
