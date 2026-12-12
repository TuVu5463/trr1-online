// Used by both the local editor and the online grader. Empty string means accepted.
function checkOutput(id,input,expected,actual){
 const p=Number(id.slice(3)),split=s=>s.trim().split('\n').map(l=>l.trim().replace(/\s+/g,' '));
 const a=split(actual),e=split(expected);
 if(p<7||[9,13,17].includes(p)){
  for(let i=0;i<Math.max(a.length,e.length);i++)if(a[i]!==e[i])return 'Dòng '+(i+1)+' · Cần '+(e[i]??'(hết)')+' · Nhận '+(a[i]?.slice(0,100)??'(thiếu)');
  return '';
 }
 if(a[0]!==e[0])return 'Giá trị tối ưu chưa đúng.';
 if(a.length!==e.length)return 'Cần đúng '+e.length+' dòng kết quả.';
 if(e[0]==='-1')return '';
 if(a[2]!==e[2])return 'Số phương án tối ưu ở dòng 3 chưa đúng.';
 const [[n,v,k,b],...m]=split(input).map(l=>l.split(' ').map(Number));
 const x=a[1].split(' ').map(Number);
 if(!/^\d+( \d+)*$/.test(a[1]))return 'Dòng 2 cần các số nguyên cách nhau bằng khoảng trắng.';
 let cost=0;
 if(p<=10||p===19||p===20){
  if(x.length!==n||x.some(t=>t!==0&&t!==1))return 'Cần n số 0/1 theo thứ tự vật ban đầu.';
  if(p===19&&x.reduce((s,t)=>s+t,0)!==k)return 'Cần chọn đúng k vật.';
  if(p===20&&x[k-1]&&x[b-1])return 'Hai vật xung khắc không thể chọn cùng nhau.';
  if(x.reduce((s,t,i)=>s+t*m[i][0],0)>v)return 'Phương án vượt sức chứa.';
  cost=x.reduce((s,t,i)=>s+t*m[i][1],0);
 }else{
  const tour=p<=14||p===21||p===22;
  if(tour&&(x[0]!==1||x[n]!==1))return 'Hành trình phải bắt đầu và kết thúc ở 1.';
  if(x.length!==n+Number(tour)||new Set(x.slice(0,n)).size!==n||x.some(t=>t<1||t>n))return 'Cần đủ các chỉ số 1 đến n, mỗi chỉ số một lần trước khi quay về hoặc kết thúc phân việc.';
  if(p===21&&x.indexOf(v)>x.indexOf(k))return 'Thứ tự thăm a và b chưa đúng.';
  if(p===24&&x.filter((t,i)=>t===i+1).length!==v)return 'Số người giữ nguyên việc chưa đúng.';
  for(let i=0;i<n;i++){
   const c=tour?m[x[i]-1][x[i+1]-1]:m[i][x[i]-1];
   if(c<0)return 'Phương án sử dụng đường hoặc công việc bị cấm.';
   cost+=c;
  }
 }
 return cost===Number(e[0])?'':'Phương án ở dòng 2 không đạt giá trị tối ưu.';
}
if(typeof module!=='undefined')module.exports=checkOutput;
