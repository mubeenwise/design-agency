const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
export async function onRequestPost({request,env}){
  if(!env.APPLICATIONS)return json({error:"Applications are not configured."},503);
  let data;try{data=await request.json()}catch{return json({error:"Invalid submission."},400)}
  const name=String(data.name||"").trim(),email=String(data.email||"").trim(),role=String(data.role||"").trim(),message=String(data.message||"").trim(),portfolio=String(data.portfolio||"").trim();
  if(!name||name.length>120||!email||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||!role||role.length>120||!message||message.length>2000||data.consent!=="on")return json({error:"Please complete the required fields and consent."},400);
  if(portfolio&&(!/^https:\/\//i.test(portfolio)||portfolio.length>500))return json({error:"Portfolio link must start with https://"},400);
  try{await env.APPLICATIONS.prepare("INSERT INTO applications (name,email,role,portfolio,message,created_at) VALUES (?,?,?,?,?,datetime('now'))").bind(name,email,role,portfolio,message).run();return json({ok:true},201)}catch{return json({error:"Could not store the submission."},500)}
}
