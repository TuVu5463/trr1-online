(()=>{
 const dialog=document.createElement('dialog');
 dialog.id='codeMatch';
 dialog.innerHTML='<div class="duelBar"><button id="backToQuiz">← Trắc nghiệm</button><strong id="duelTitle"></strong><b id="duelClock"></b><button data-theme-toggle>Đổi màu</button></div>';
 document.body.append(dialog);
 const css=document.createElement('style');
 css.textContent=`
 #codeMatch{width:98vw;max-width:1680px;height:96dvh;max-height:96dvh;padding:0;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:14px;overflow:hidden}
 #codeMatch::backdrop{background:#08090bc9}
 .duelBar,#codeStrip:not(:empty){display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface);padding:10px 14px;border:1px solid var(--line)}
 #codeStrip:not(:empty){margin:12px 0;border-radius:12px}
 #codeMatch iframe{width:100%;height:calc(100% - 66px);border:none}
 #codeMatch iframe[hidden]{display:none}
 #duelClock{margin-left:auto;font:700 21px monospace;color:var(--brand)}
 #codeStrip button.passed{background:var(--goodbg);color:var(--good)}
 @media(max-width:630px){.duelBar{gap:6px;padding:6px;font-size:12px}.duelBar button{font-size:12px;padding:6px}#duelTitle{display:none}}
 `;document.head.append(css);
 let frames=new Map(),current,request=null;
 el('backToQuiz').onclick=()=>dialog.close();
 const send=(id,data)=>frames.get(id)?.contentWindow?.postMessage({id,mid:current,theme:document.documentElement.dataset.theme,...data},location.origin);
 new MutationObserver(()=>frames.forEach((f,id)=>send(id,{}))).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 function show(id){
 if(!frames.has(id)){
 const f=document.createElement('iframe');f.title=id;f.src='solve.html?match='+encodeURIComponent(current)+'#'+id;
 frames.set(id,f);dialog.append(f);f.onload=()=>send(id,state?.code_ac?.includes(id)?{verdict:'AC',detail:'Đã tính điểm.'}:{});
 }
 frames.forEach((f,key)=>f.hidden=key!==id);
 el('duelTitle').textContent=id+' · C++17 · 5 điểm';
 el('duelClock').textContent=el('arenaClock')?.textContent||'';
 dialog.showModal();
 }
 window.refreshDuel=()=>{
 const s=state,strip=el('codeStrip');
 if(!s||current!==s.match||s.phase!=='active'||s.mine?.submitted){
 dialog.close();frames.forEach(f=>f.remove());frames.clear();current=s?.match;request?.abort();window.grading=false
 }
 if(!strip||!s?.code_ids?.length)return;
 strip.replaceChildren();
 const note=document.createElement('strong');note.textContent='C++ · 5 điểm/bài';strip.append(note);
 s.code_ids.forEach((id,i)=>{
 const b=document.createElement('button'),ok=s.code_ac.includes(id);
 b.textContent=(i+1)+'. '+id+(ok?' ✓ AC':'')+(s.phase==='finished'?' · Đối thủ '+(s.opponent_code_ac.includes(id)?'AC':'—'):'');
 if(ok)b.className='passed';
 b.disabled=s.phase!=='active'||s.mine.submitted||Date.now()+offset<Date.parse(s.starts_at);
 b.onclick=()=>show(id);strip.append(b);
 if(ok)send(id,{verdict:'AC',detail:'Đã tính điểm.'});
 });
 const info=document.createElement('span');info.className='muted tiny';info.textContent='Bạn '+s.code_ac.length+'/2 AC · Đối thủ '+s.opp_code_count+'/2 AC · '+(s.phase==='finished'?'Tổng điểm gồm cả C++.':'Nộp từng bài trước khi nộp toàn trận.');strip.append(info)
 };
 addEventListener('message',async e=>{
 const {mid,id,code}=e.data||{};
 if(e.origin!==location.origin||typeof code!=='string'||e.source!==frames.get(id)?.contentWindow||mid!==current||state?.phase!=='active'||state.mine.submitted||!state.code_ids.includes(id))return;
 if(window.grading)return send(id,{verdict:'Đang chấm bài khác',detail:'Chờ hoàn tất rồi nộp lại.'});
 window.grading=true;
 const ctrl=request=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),58000);
 try{
 const owner=user?.id;
 const sessionOf=async refresh=>{
  const {data,error}=await (refresh?db.auth.refreshSession():db.auth.getSession());
  if(error)throw Error(error.status===429?'Đăng nhập tạm bị giới hạn. Hãy đợi trước khi thử lại.':'Không lấy được phiên. Hãy lưu mã và kiểm tra kết nối hoặc đăng nhập lại.');
  const s=data?.session;
  if(!s?.access_token||!owner||s.user?.id!==owner)throw Error('Phiên đăng nhập đã thay đổi. Hãy lưu mã và kiểm tra tài khoản.');
  return s;
 };
 const submit=async session=>{
  if(current!==mid||state?.phase!=='active'||state.mine.submitted||user?.id!==owner||ctrl.signal.aborted)throw Error('Phiên hoặc trận đã thay đổi.');
  const r=await fetch('/api/grade',{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({match:mid,id,code})});
  if(!r.headers.get('content-type')?.includes('application/json'))throw Error('Máy chấm trả HTTP '+r.status+'. Kiểm tra Vercel.');
  return {r,d:await r.json()};
 };
 const session=await sessionOf(false);
 let {r,d}=await submit(session);
 // Only retry a rejection before the grading slot was reserved.
 if(r.status===401&&d.kind==='SESSION'){
  const latest=await sessionOf(false);
  const fresh=latest.access_token!==session.access_token?latest:await sessionOf(true);
  ({r,d}=await submit(fresh));
 }
 if(!r.ok){
  if(d.kind==='RESERVATION'){
   if(state?.mine?.submitted||state?.phase!=='active'||Date.now()+offset>=Date.parse(state.deadline))d.error='Trận đã khóa.';
   else if(state.code_ac?.includes(id))d.error='Bài đã được tính điểm.';
  }
  throw Error((d.error||'Lỗi chấm')+' ['+r.status+' · '+(d.kind||'API')+' · '+(d.requestId||'')+']');
 }
 if(current===mid)send(id,{verdict:d.verdict,detail:(d.passed??0)+' test đúng. '+(d.detail||'')});
 }catch(err){if(current===mid)send(id,{verdict:'Chưa xác nhận',detail:err.message})}
 finally{clearTimeout(timeout);if(request===ctrl){window.grading=false;request=null;act('state')}}
 });
 window.refreshDuel()
})();
