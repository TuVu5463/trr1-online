const mid=new URLSearchParams(location.search).get('match');
const duel=!!mid&&parent!==window;
const prefix=duel?'duel.'+mid+'.':'cpp1.';
if(duel)document.documentElement.classList.add('duel');
const $=id=>document.getElementById(id);
const ed=ace.edit('editor',{mode:'ace/mode/c_cpp',useWorker:false,showPrintMargin:false,tabSize:4,fontSize:15});
const theme=()=>ed.setTheme(document.documentElement.dataset.theme==='dark'?'ace/theme/tomorrow_night':'ace/theme/textmate');
theme();new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const starter='#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    \n    return 0;\n}\n';
let accepted=false;let pos,tests,worker,timer,busy=false,loading=false;
const mem={};
function read(id){try{return JSON.parse(localStorage.getItem(prefix+id))||mem[id]||{}}catch{return mem[id]||{}}}
function save(change){
 const id=bank[pos].id;
 mem[id]={...read(id),...change};
 try{localStorage.setItem(prefix+id,JSON.stringify(mem[id]));$('saved').textContent='Đã lưu trên máy'}
 catch{$('saved').textContent='Không lưu được trên máy'}
}
ed.on('change',()=>{if(!loading)save({code:ed.getValue()})});
function refresh(){
 $('progress').textContent=bank.filter(p=>read(p.id).ac).length+'/'+bank.length+' AC';
 $('history').textContent=(read(bank[pos].id).log||[]).join('\n')||'Chưa có lượt nộp.';
}
function buttons(){
 for(const id of ['run','submit','example'])$(id).disabled=busy||!tests;
 $('stop').hidden=!busy;if(accepted)$('submit').disabled=true;
 $('prev').disabled=pos===0;$('next').disabled=pos===bank.length-1;
}
function stop(){
 clearTimeout(timer);worker?.terminate();worker=null;
 if(busy){busy=false;$('status').textContent='Đã dừng';buttons()}
}
async function openTask(){
 stop();pos=Math.max(0,bank.findIndex(p=>p.id===location.hash.slice(1)));
 const p=bank[pos];tests=null;buttons();
 for(const id of ['name','desc','inp','out'])$(id).textContent=p[id];
 $('meta').textContent=p.id+'   /   '+p.group+'   ·   2 giây/test';
 loading=true;ed.setValue(read(p.id).code??starter,-1);loading=false;
 $('saved').textContent='Tự lưu trên máy';refresh();
 $('status').className='';$('status').textContent='Console';
 $('result').textContent='Ctrl + Enter để chạy thử.\nLần đầu tải Clang khoảng 28 MB.';
 $('sample').textContent=$('expected').textContent=$('input').value='';
 try{
 const res=await fetch('cpp/'+p.id+'.json');if(!res.ok)throw Error(res.status);
 const data=await res.json();if(p!==bank[pos])return;
 tests=data;$('sample').textContent=$('input').value=data[0][0];$('expected').textContent=data[0][1];buttons()
 }catch(e){if(p===bank[pos])$('result').textContent='Không tải được test. Mở qua HTTP và kiểm tra thư mục cpp. '+e}
 document.querySelector('article').parentElement.scrollTop=0;
}
function select(i){location.hash=bank[i].id}
$('list').onclick=()=>location.href='code.html';
$('prev').onclick=()=>select(pos-1);$('next').onclick=()=>select(pos+1);
$('example').onclick=()=>$('input').value=tests[0][0];
$('reset').onclick=()=>{if(confirm('Xóa mã đang viết và khôi phục khung ban đầu?'))ed.setValue(starter,-1)};
$('download').onclick=()=>{const a=document.createElement('a');a.download=bank[pos].id+'.cpp';a.href=URL.createObjectURL(new Blob([ed.getValue()]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const lines=s=>s.trim().split('\n').map(t=>t.trim().replace(/\s+/g,' '));
function judge(submit){
 if(busy||!tests)return;
 const code=ed.getValue(),inputs=submit?tests.map(t=>t[0]):[$('input').value+'\n'];
 const status=$('status'),result=$('result');
 let current=0,peak=0;
 busy=true;buttons();status.className='';status.textContent='Khởi tạo Clang…';result.textContent='Chấm bản mã lúc nhấn nút.';
 function finish(verdict,detail){
  clearTimeout(timer);busy=false;buttons();
  status.textContent=verdict;status.className=['AC','Đã chạy'].includes(verdict)?'pass':'fail';
  result.textContent=detail||'';
  if(submit&&['AC','WA','TLE','CE','RE','OLE'].includes(verdict)){
   const old=read(bank[pos].id);
   save({last:verdict,ac:old.ac||verdict==='AC',log:[new Date().toLocaleString('vi-VN')+' · '+verdict+' · '+current+'/'+tests.length,...old.log||[]].slice(0,20)});refresh()
  }
  if(verdict!=='AC'&&verdict!=='Đã chạy')stop()
 }
 const timeout=()=>finish('TLE','Test '+(current+1)+' quá 2 giây. Kiểm tra vòng lặp và điều kiện cắt nhánh.');
 timer=setTimeout(()=>finish('Lỗi tải / biên dịch','Quá 120 giây. Kiểm tra kết nối và thử lại.'),120000);
 try{
 const w=worker??=new Worker('cpp/worker.js');
 w.onerror=e=>finish('Lỗi Worker',e.message||'Kiểm tra thư mục cpp và địa chỉ HTTP.');
 w.onmessage=({data:d})=>{
 if(w!==worker||!busy)return;
 if(d.msg){status.textContent=d.msg;return}
 if(d.start!=null){
 clearTimeout(timer);timer=setTimeout(timeout,2000);
 status.textContent='Đang chạy '+(d.start+1)+'/'+inputs.length;return
 }
 clearTimeout(timer);
 if(d.err)return finish(d.err,(d.err==='CE'?'':'Test '+(current+1)+'\n')+d.detail);
 if(d.done)return finish('AC',current+'/'+tests.length+' test đúng.\nChậm nhất '+peak+' ms.');
 if(d.ms>2000)return timeout();
 if(!submit)return finish('Đã chạy',d.out+(d.detail?'\n'+d.detail:'')||'(Không có output)');
 const got=lines(d.out),want=lines(tests[current][1]);
 let k=0;while(k<want.length&&got[k]===want[k])k++;
 if(k<Math.max(want.length,got.length))return finish('WA','Test '+(current+1)+' · dòng '+(k+1)+'\nCần: '+(want[k]??'(hết)')+'\nNhận: '+(got[k]?.slice(0,300)??'(thiếu)')+'\nInput:\n'+inputs[current]);
 peak=Math.max(d.ms,peak);current++;
 };
 w.postMessage({inputs,code})
 }catch(e){finish('Lỗi Worker',String(e))}
}
$('stop').onclick=stop;$('run').onclick=()=>judge(false);$('submit').onclick=()=>judge(true);
ed.commands.addCommand({name:'runCPP',bindKey:{win:'Ctrl-Enter',mac:'Command-Enter'},exec:()=>judge(false)});
if(duel){
 $('submit').textContent='Nộp cho trận';
 $('stop').hidden=true;
 addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent||e.data?.mid!==mid)return;
 const d=e.data;
 if(d.theme)document.documentElement.dataset.theme=d.theme;
 if(d.id!==bank[pos]?.id)return;
 if(d.verdict){
 busy=false;accepted=d.verdict==='AC';buttons();
 $('status').textContent=accepted?'AC · +5 điểm':d.verdict;
 $('status').className=accepted?'pass':'fail';
 $('result').textContent=d.detail||'';
 }
 });
 $('submit').onclick=()=>{
 if(busy||accepted)return;
 busy=true;buttons();$('stop').hidden=true;
 $('status').textContent='Máy chủ đang chấm…';$('result').textContent='Đợi xác nhận trước khi nộp toàn trận.';
 parent.postMessage({mid,id:bank[pos].id,code:ed.getValue()},location.origin)
 };
}
window.onhashchange=openTask;openTask();
