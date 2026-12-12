const {Worker}=require('node:worker_threads'),path=require('node:path');
module.exports=(id,code,base=process.cwd())=>new Promise((resolve,reject)=>{
 const w=new Worker(path.join(base,'judge/run.cjs'),{workerData:{id,code,root:path.join(base,'cpp')},resourceLimits:{maxOldGenerationSizeMb:320}});
 let timer,closed=false;
 function end(r,e){if(closed)return;closed=true;clearTimeout(timer);clearTimeout(max);w.terminate();e?reject(e):resolve(r)}
 const max=setTimeout(()=>end({verdict:'Quá thời gian biên dịch / chấm'}),45000);
 w.on('message',m=>{clearTimeout(timer);if(m.start!=null)timer=setTimeout(()=>end({verdict:'TLE',passed:m.start}),2000);else end(m)});
 w.on('error',e=>end(null,e));w.on('exit',()=>end(null,Error('Worker stopped')));
});
