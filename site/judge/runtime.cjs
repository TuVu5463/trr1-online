const fs=require('node:fs'),path=require('node:path');
// Literal paths let the serverless build trace resources even if only read inside a Worker.
const paths=(id)=>({
  'judge/run.cjs':()=>fs.existsSync(path.join(process.cwd(),'judge/run.cjs')),
  'cpp/worker.js':()=>fs.existsSync(path.join(process.cwd(),'cpp/worker.js')),
  'cpp/compiler.js':()=>fs.existsSync(path.join(process.cwd(),'cpp/compiler.js')),
  'cpp/checker.js':()=>fs.existsSync(path.join(process.cwd(),'cpp/checker.js')),
  'cpp/assets/runtime-manifest.v1.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/assets/runtime-manifest.v1.json')),
  'cpp/assets/bin/memfs.wasm.gz':()=>fs.existsSync(path.join(process.cwd(),'cpp/assets/bin/memfs.wasm.gz')),
  'cpp/assets/bin/clang.wasm.gz':()=>fs.existsSync(path.join(process.cwd(),'cpp/assets/bin/clang.wasm.gz')),
  'cpp/assets/bin/lld.wasm.gz':()=>fs.existsSync(path.join(process.cwd(),'cpp/assets/bin/lld.wasm.gz')),
  'cpp/assets/bin/sysroot.tar.gz':()=>fs.existsSync(path.join(process.cwd(),'cpp/assets/bin/sysroot.tar.gz')),
  'cpp/TRR001.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR001.json')),
  'api/_hidden/TRR001.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR001.json')),
  'cpp/TRR002.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR002.json')),
  'api/_hidden/TRR002.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR002.json')),
  'cpp/TRR003.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR003.json')),
  'api/_hidden/TRR003.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR003.json')),
  'cpp/TRR004.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR004.json')),
  'api/_hidden/TRR004.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR004.json')),
  'cpp/TRR005.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR005.json')),
  'api/_hidden/TRR005.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR005.json')),
  'cpp/TRR006.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR006.json')),
  'api/_hidden/TRR006.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR006.json')),
  'cpp/TRR007.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR007.json')),
  'api/_hidden/TRR007.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR007.json')),
  'cpp/TRR008.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR008.json')),
  'api/_hidden/TRR008.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR008.json')),
  'cpp/TRR009.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR009.json')),
  'api/_hidden/TRR009.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR009.json')),
  'cpp/TRR010.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR010.json')),
  'api/_hidden/TRR010.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR010.json')),
  'cpp/TRR011.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR011.json')),
  'api/_hidden/TRR011.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR011.json')),
  'cpp/TRR012.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR012.json')),
  'api/_hidden/TRR012.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR012.json')),
  'cpp/TRR013.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR013.json')),
  'api/_hidden/TRR013.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR013.json')),
  'cpp/TRR014.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR014.json')),
  'api/_hidden/TRR014.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR014.json')),
  'cpp/TRR015.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR015.json')),
  'api/_hidden/TRR015.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR015.json')),
  'cpp/TRR016.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR016.json')),
  'api/_hidden/TRR016.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR016.json')),
  'cpp/TRR017.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR017.json')),
  'api/_hidden/TRR017.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR017.json')),
  'cpp/TRR018.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR018.json')),
  'api/_hidden/TRR018.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR018.json')),
  'cpp/TRR019.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR019.json')),
  'api/_hidden/TRR019.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR019.json')),
  'cpp/TRR020.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR020.json')),
  'api/_hidden/TRR020.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR020.json')),
  'cpp/TRR021.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR021.json')),
  'api/_hidden/TRR021.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR021.json')),
  'cpp/TRR022.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR022.json')),
  'api/_hidden/TRR022.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR022.json')),
  'cpp/TRR023.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR023.json')),
  'api/_hidden/TRR023.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR023.json')),
  'cpp/TRR024.json':()=>fs.existsSync(path.join(process.cwd(),'cpp/TRR024.json')),
  'api/_hidden/TRR024.json':()=>fs.existsSync(path.join(process.cwd(),'api/_hidden/TRR024.json')),
});
module.exports=function runtime(id,base){
 const files=Object.entries(paths(id)).filter(([f])=>!f.includes('/TRR')||f.endsWith('/'+id+'.json'));
 const roots=base?[base]:[process.cwd(),path.resolve(__dirname,'..'),path.resolve('site')];
 let best=files.map(([f])=>f);
 for(const root of new Set(roots)){
  const missing=files.filter(([f,exists])=>!(root===process.cwd()?exists():fs.existsSync(path.join(root,f)))).map(([f])=>f);
  if(!missing.length)return root;
  if(missing.length<best.length)best=missing;
 }
 throw Object.assign(Error('Missing runtime'),{code:'TRR_FILES',missing:best});
};
