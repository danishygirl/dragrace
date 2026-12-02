// Independent home settings keep the initial page lightweight.
const key='home-v1';
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
export async function onRequestGet({env}){
 if(!env.DRAG_DATA)return reply({error:'Armazenamento não configurado'},503);
 try{return reply(await env.DRAG_DATA.get(key,'json')||{});}catch{return reply({error:'Falha na leitura'},503);}
}
export async function onRequestPut({request,env}){
 if(!env.DRAG_DATA||!env.MOD_PASSWORD)return reply({error:'Configure DRAG_DATA e MOD_PASSWORD no Cloudflare'},503);
 const enc=new TextEncoder();const a=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(env.MOD_PASSWORD))),b=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(request.headers.get('X-Mod-Password')||'')));let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];if(diff)return reply({error:'Senha incorreta'},401);
 if(request.headers.get('Origin')!==new URL(request.url).origin)return reply({error:'Origem inválida'},403);
 try{
 const raw=await request.text();if(raw.length>6000000)return reply({error:'Imagem muito grande. Utilize um link HTTPS.'},413);
 const d=JSON.parse(raw);if(!d||typeof d!=='object')return reply({error:'Dados inválidos'},400);
 const {cover,title,synopsis,season,whatsapp,groupLabel,coverX,coverY,coverGradient}=d;
 if(typeof cover!=='string'||(cover&&!/^(https:\/\/|assets\/[\w./-]+$|data:image\/(jpeg|png|webp);base64,)/i.test(cover)))return reply({error:'Imagem inválida'},400);
 if(typeof whatsapp!=='string'||(whatsapp&&!/^https:\/\//i.test(whatsapp)))return reply({error:'Link HTTPS inválido'},400);
 if(typeof title!=='string'||title.length>200||typeof synopsis!=='string'||synopsis.length>10000||typeof groupLabel!=='string'||groupLabel.length>100||!Number.isInteger(season)||season<1||season>999||![coverX,coverY,coverGradient].every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100))return reply({error:'Campos da Home inválidos'},400);
 await env.DRAG_DATA.put(key,JSON.stringify({cover,title,synopsis,season,whatsapp,groupLabel,coverX,coverY,coverGradient}));return reply({ok:true});
 }catch{return reply({error:'Não foi possível salvar a Home'},500);}
}
