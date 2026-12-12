const {parentPort,workerData}=require('node:worker_threads'),fs=require('node:fs'),path=require('node:path');
const root=workerData.root,read=f=>fs.readFileSync(path.join(root,f),'utf8');
globalThis.self=globalThis;
globalThis.location=new URL('https://local.invalid/worker.js');
globalThis.fetch=async url=>{
 const f=new URL(url).pathname;
 if(!/^\/assets\/(bin\/[a-z.]+\.gz|runtime-manifest\.v1\.json)$/.test(f))throw Error('asset '+f);
 return new Response(fs.readFileSync(path.join(root,f)),{headers:{'Content-Type':f.endsWith('json')?'application/json':'application/octet-stream'}});
};
const tests=JSON.parse(read(workerData.id+'.json'));
const extra=JSON.parse(fs.readFileSync(path.join(root,'../api/_hidden',workerData.id+'.json'),'utf8'));
tests.push(...extra);
const check=require(path.join(root,"checker.js"));
const lines=s=>s.trim().split('\n').map(t=>t.trim().replace(/\s+/g,' ')).join('\n');
let passed=0,ended=false;
globalThis.postMessage=d=>{
 if(ended)return;
 if(d.start!=null)return parentPort.postMessage({start:d.start});
 let verdict=d.err;
 if(d.i!=null&&!verdict){
 if(d.ms>2000)verdict='TLE';
 else if(check(workerData.id,...tests[d.i],d.out))verdict='WA';
 else passed++;
 }
 if(d.done)verdict=passed===tests.length?'AC':'RE';
 if(verdict){ended=true;parentPort.postMessage({verdict,passed,detail:String(d.detail||'').slice(0,1800)})}
};
globalThis.importScripts=()=>{};
require('node:vm').runInThisContext(read('compiler.js')+'\n'+read('worker.js'));
onmessage({data:{code:workerData.code,inputs:tests.map(t=>t[0])}});
