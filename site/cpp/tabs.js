(()=>{
 const header=document.querySelector('header'),home=!!document.getElementById('mainNav'),quiz=!!document.getElementById('app'),tabs=document.createElement('nav');
 tabs.className='tabs';tabs.setAttribute('aria-label','Điều hướng chính');
 if(home){tabs.id='mainNav';tabs.append(...document.getElementById('mainNav').children)}
 else tabs.innerHTML='<a href="practice.html#practice">Ôn tập</a><a href="practice.html#exam">Thi thử</a><a href="code.html">Luyện code</a><a href="index.html#arena">Thi đấu</a><a href="index.html#ranks">Bảng xếp hạng</a><a href="index.html#profile">Hồ sơ</a>';
 const tools=document.createElement('div');tools.className='toolsTop';
 tools.append(...header.querySelectorAll('#progress,[data-theme-toggle],#logout,#saveinfo,#homeBtn'));
 header.className='sitebar';header.innerHTML='<a href="index.html" class="wordmark"><i>∑</i>TRR1</a>';
 header.append(tabs,tools);
 function mark(i){[...tabs.children].forEach((a,n)=>{if(n===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
 function active(){return location.hash==='#exam'?1:0}
 mark(home?3:quiz?active():2);
 if(quiz){
 const update=()=>{mark(active());document.getElementById(active()?'exam':'practice')?.closest('.card')?.scrollIntoView({block:'center',behavior:'smooth'})};
 addEventListener('hashchange',update);
 document.getElementById('app').addEventListener('click',e=>{if(e.target.id==='exam'||e.target.id==='practice')mark(e.target.id==='exam'?1:0)});
 }
 if(home){
 const ids=['arena','ranks','profile'];
 [...tabs.children].slice(3).forEach((b,i)=>b.addEventListener('click',()=>mark(i+3)));
 const i=ids.indexOf(location.hash.slice(1));
 if(i>=0){
 const wait=new MutationObserver(()=>{if(typeof state!=='undefined'&&state?.phase==='idle'){wait.disconnect();tabs.children[i+3].click()}});
 wait.observe(document.getElementById('online'),{childList:true});mark(i+3);
 }
 }
})();
