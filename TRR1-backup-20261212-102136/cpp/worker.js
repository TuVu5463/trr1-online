importScripts('compiler.js');
let compiler;
const headers='iostream iomanip sstream string vector array deque list map set unordered_set unordered_map stack queue algorithm numeric iterator utility functional tuple bitset limits climits cstdint cstdlib cstdio cstring cmath cctype cassert chrono random complex memory type_traits fstream'.split(' ').map(h=>'#include <'+h+'>').join('\n');
onmessage=async({data:{code,inputs}})=>{
 try{
 compiler??=await clangWasm.createCompiler('cpp',{std:'gnu++17',baseUrl:new URL('assets/',location.href).href,onProgress:x=>postMessage({msg:'Tải Clang '+Math.round(x*100)+'%'})});
 postMessage({msg:'Đang biên dịch C++17…'});
 const app=await compiler.run(code.replace(/^\s*#\s*include\s*[<"]bits\/stdc\+\+\.h[>"]/gm,(m,i)=>headers+'\n#line '+code.slice(0,i).split('\n').length+'\n'));
 if(!app.test)return postMessage({err:'CE',detail:app.errors.join('\n')});
 for(let i=0;i<inputs.length;i++){
 postMessage({start:i});
 try{const r=await app.test(inputs[i]);postMessage({i,out:r.stdout,ms:r.runMs,err:r.exitCode===0?'':'RE',detail:r.stderr})}
 catch(e){postMessage({err:String(e).includes('OLE')?'OLE':'RE',detail:String(e)});return}
 }
 postMessage({done:true})
 }catch(e){postMessage({err:'Lỗi môi trường',detail:String(e)})}
};
