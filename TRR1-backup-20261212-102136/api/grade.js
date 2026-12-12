const grade=require('../judge/grade.cjs');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const fail=(status,error)=>res.status(status).json({error});
 if(req.method!=='POST')return fail(405,'POST');
 const {SUPABASE_URL:url,SUPABASE_SERVICE_ROLE_KEY:key}=process.env;
 if(!url||!key)return fail(503,'Chưa cấu hình máy chấm trên Vercel.');
 const token=req.headers.authorization||'',{match,id,code}=req.body||{};
 if(!/^Bearer [\w.-]+$/.test(token)||!/^TRR0(0[1-9]|1\d|2[0-4])$/.test(id)||typeof id!=='string'||typeof match!=='string'||!/^[a-f0-9-]{36}$/.test(match)||typeof code!=='string'||code.length>40000)return fail(400,'Dữ liệu không hợp lệ hoặc mã vượt 40.000 ký tự.');
 try{
 const user=await fetch(url+'/auth/v1/user',{headers:{apikey:key,Authorization:token}});
 if(!user.ok)return fail(401,'Phiên đăng nhập hết hạn hoặc cấu hình Supabase sai.');
 const uid=(await user.json()).id;
 if(!uid)return fail(401,'Thiếu tài khoản.');
 async function record(credit){
 const r=await fetch(url+'/rest/v1/rpc/trr_grade',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({p_uid:uid,p_mid:match,p_problem:id,p_credit:credit})});
 if(!r.ok)throw Error('RPC '+r.status);
 return (await r.json())===true;
 }
 if(!await record(false))return fail(409,'Chờ 10 giây giữa hai lượt nộp. Kiểm tra trận còn mở và bài chưa AC.');
 const result=await grade(id,code);
 if(result.verdict==='AC'&&!await record(true))return fail(409,'Không ghi được điểm. Kiểm tra hạn trận và trạng thái đã nộp.');
 return res.status(200).json(result);
 }catch(e){console.error('grade',e.message);return fail(503,'Máy chấm lỗi. Kiểm tra migration 06, cấu hình và log máy chủ.')}
};
