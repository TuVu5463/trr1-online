const grade=require('../judge/grade.cjs');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const requestId=require('node:crypto').randomUUID().slice(0,12);
 let stage='config';
 let rpcCode='';
 const fail=(status,error,kind='GRADE',upstream=0)=>{
  console.warn('trr-grade',{requestId,stage,status,kind,upstream,rpcCode});
  return res.status(status).json({error,kind,requestId});
 };
 if(req.method!=='POST')return fail(405,'POST');
 const url=process.env.SUPABASE_URL?.trim().replace(/\/+$/,''),key=process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
 const authKey=process.env.SUPABASE_PUBLISHABLE_KEY?.trim()||key;
 if(!url||!key)return fail(503,'Chưa cấu hình máy chấm trên Vercel.');
 if(key.startsWith('sb_publishable_'))return fail(503,'Cần khóa máy chủ cho RPC.','RPC_KEY');
 const token=req.headers.authorization||'',{match,id,code}=req.body||{};
 if(!/^Bearer [\w.-]+$/.test(token)||/^Bearer (undefined|null)$/.test(token))return fail(401,'Không có phiên đăng nhập.','SESSION');
 if(!/^TRR0(0[1-9]|1\d|2[0-4])$/.test(id)||typeof id!=='string'||typeof match!=='string'||!/^[a-f0-9-]{36}$/.test(match)||typeof code!=='string'||code.length>40000)return fail(400,'Dữ liệu không hợp lệ hoặc mã vượt 40.000 ký tự.');
 try{
 stage='auth';
 const user=await fetch(url+'/auth/v1/user',{headers:{apikey:authKey,Authorization:token},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});
 if(!user.ok){
  const info=await user.json().catch(()=>({}))||{};
  if(user.status===429){
   const wait=Math.min(3600,Math.max(1,parseInt(user.headers.get('retry-after'),10)||10));
   res.setHeader('Retry-After',String(wait));
   return fail(429,'Supabase tạm giới hạn xác thực. Thử lại sau '+wait+' giây.','AUTH_RATE',429);
  }
  if(user.status>=500)return fail(503,'Dịch vụ xác thực tạm lỗi. Thử lại sau ít giây.','AUTH_SERVICE',user.status);
  if(/invalid api key|no api key|invalid apikey/i.test(info.message||info.msg||''))return fail(503,'Admin cần kiểm tra URL và API key của máy chấm.','AUTH_CONFIG',user.status);
  if(info.error_code==='user_banned')return fail(403,'Tài khoản đang bị hạn chế. Liên hệ quản trị viên.','ACCOUNT_RESTRICTED',user.status);
  if(user.status===401||['bad_jwt','session_not_found','user_not_found','session_expired'].includes(info.error_code))
   return fail(401,'Không xác thực được phiên. Hãy lưu mã và đăng nhập lại nếu lỗi tiếp diễn.','SESSION',user.status);
  return fail(403,'Yêu cầu xác thực bị từ chối. Liên hệ quản trị viên.','AUTH_DENIED',user.status);
 }
 const uid=(await user.json()).id;
 if(!uid)return fail(401,'Thiếu thông tin phiên.','SESSION');
 async function record(credit){
 stage=credit?"credit":"reserve";
 const r=await fetch(url+'/rest/v1/rpc/trr_grade',{method:'POST',headers:{apikey:key,...(key.startsWith('sb_secret_')?{}:{Authorization:'Bearer '+key}),'Content-Type':'application/json'},body:JSON.stringify({p_uid:uid,p_mid:match,p_problem:id,p_credit:credit})});
 if(!r.ok){
   const body=await r.json().catch(()=>null);
   if(typeof body?.code==='string'&&/^[A-Z0-9_]{3,24}$/.test(body.code))rpcCode=body.code;
   throw Object.assign(Error('RPC'),{upstream:r.status});
  }
 return (await r.json())===true;
 }
 if(!await record(false))return fail(409,'Chưa thể nộp bài. Hai lượt nộp cần cách nhau hơn 10 giây.','RESERVATION');
 stage='judge';
 const result=await grade(id,code);
 if(result.verdict==='AC'&&!await record(true))return fail(409,'Không ghi được điểm. Kiểm tra hạn trận và trạng thái đã nộp.');
 return res.status(200).json(result);
 }catch(e){
  if(stage==='auth')return fail(503,'Không kết nối được dịch vụ xác thực. Thử lại sau ít giây.','AUTH_NETWORK');
  if(stage==='judge'){
   const cause=/^[A-Z0-9_]{2,52}$/.test(e.code||'')?e.code:'UNKNOWN';
   const kind=({TRR_FILES:'JUDGE_FILES',TRR_COMPILER:'JUDGE_COMPILER',ERR_WORKER_OUT_OF_MEMORY:'JUDGE_MEMORY',ERR_WORKER_INIT_FAILED:'JUDGE_INIT',MODULE_NOT_FOUND:'JUDGE_MODULE',TRR_EXIT:'JUDGE_EXIT',ENOENT:'JUDGE_FILES',EAGAIN:'JUDGE_BUSY'})[cause]||'JUDGE_RUNTIME';
   console.error('trr-judge',{requestId,problem:id,cause,missing:e.missing,exitCode:e.exitCode,exception:e.name,node:process.version});
   const msg=kind==='JUDGE_FILES'?'Máy chấm thiếu tài nguyên. Admin xem mục missing trong Logs.':kind==='JUDGE_MEMORY'?'Worker vượt bộ nhớ.':'Máy chấm gặp lỗi. Gửi mã này cho quản trị viên.';
   return fail(503,msg,kind);
  }
  if(stage==='reserve'){
   if(e.upstream===401)return fail(503,'Khóa máy chấm bị từ chối. Kiểm tra project và khóa server.','RPC_KEY',401);
   if(e.upstream===403)return fail(503,'Không đủ quyền gọi trr_grade. Kiểm tra vai trò và quyền EXECUTE.','RPC_PERMISSION',403);
   if(e.upstream===404)return fail(503,'Không tìm thấy RPC. Kiểm tra URL, hàm trr_grade và cache schema.','RPC_MISSING',404);
  }
  return fail(503,stage==='credit'?'Chưa xác nhận được điểm. Kiểm tra trạng thái trận.':'Không mở được lượt chấm. Liên hệ quản trị viên.','RPC',e.upstream||0);
 }
};
