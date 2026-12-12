const $=id=>document.getElementById(id),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
const topics=['Tất cả',...new Set(bank.map(p=>p.group))];
let topic=topics[0];
function draw(){
 const data=bank.map((p,i)=>{
 let s={};try{s=JSON.parse(localStorage.getItem('cpp1.'+p.id))||{}}catch{}
 const level=i<4?'Dễ':[8,12,16,21,22,24].includes(i+1)?'Khó':'Vừa';
 return {...p,level,status:(s.ac&&(i<6||s.planVersion))?'Đã giải':s.code||s.last?'Đang làm':'Chưa làm'}
 });
 const ac=data.filter(p=>p.status==='Đã giải').length;
 $('stat').textContent=ac+' / '+bank.length+' bài đã giải';document.querySelector('progress').value=ac;
 $('groups').replaceChildren(...topics.map(t=>{
 const b=document.createElement('button');b.textContent=t+'  '+data.filter(p=>p.group===t||t===topics[0]).length;b.className=topic===t?'chosen':'';b.onclick=()=>{topic=t;draw()};return b
 }));
 const shown=data.filter(p=>(topic===topics[0]||topic===p.group)&&(!$('state').value||p.status===$('state').value)&&(!$('level').value||p.level===$('level').value)&&norm([p.name,p.id,p.group].join(' ')).includes(norm($('search').value.trim())));
 $('num').textContent=shown.length+' bài';$('random').disabled=!shown.length;
 $('random').onclick=()=>location.href='solve.html#'+shown[Math.floor(Math.random()*shown.length)].id;
 $('rows').replaceChildren(...shown.map(p=>{
 const a=document.createElement('a');a.href='solve.html#'+p.id;a.className='row';
 a.innerHTML='<span class="'+(p.status==='Đã giải'?'pass':'')+'">'+(p.status==='Đã giải'?'✓ ':'')+p.status+'</span><code>'+p.id+'</code><strong>'+p.name+'</strong><span class="tag g'+topics.indexOf(p.group)+'">'+p.group+'</span><span class="lvl '+(p.level==='Dễ'?'easy':p.level==='Khó'?'hard':'')+'">'+p.level+'</span>';return a
 }));
 if(!shown.length)$('rows').innerHTML='<p style="padding:24px">Không có bài phù hợp. Hãy đổi bộ lọc hoặc từ khóa.</p>';
}
for(const id of ['state','level','search'])$(id).oninput=draw;
window.onpageshow=draw;window.onstorage=draw;draw();
