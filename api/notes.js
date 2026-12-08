const {timingSafeEqual}=require('node:crypto');
module.exports=async function(req,res){
res.setHeader('Cache-Control','no-store');
const {STUDY_SYNC_PASSWORD,UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN}=process.env;
if(!STUDY_SYNC_PASSWORD||!UPSTASH_REDIS_REST_URL||!UPSTASH_REDIS_REST_TOKEN)return res.status(503).json({error:'Sync not configured'});
const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+STUDY_SYNC_PASSWORD);if(a.length!==b.length||!timingSafeEqual(a,b))return res.status(401).json({error:'Unauthorized'});
if(!['GET','PUT'].includes(req.method))return res.status(405).end();
try{let cmd=['GET','wolfhr-fieldbook-v3'];if(req.method==='PUT'){const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);if(!raw||Buffer.byteLength(raw)>1000000)return res.status(413).end();const data=JSON.parse(raw);if(!Array.isArray(data.modules)||data.modules.length!==15)return res.status(400).end();cmd=['SET','wolfhr-fieldbook-v3',raw]}
const r=await fetch(UPSTASH_REDIS_REST_URL,{method:'POST',headers:{Authorization:'Bearer '+UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},body:JSON.stringify(cmd)});const j=await r.json();if(!r.ok||j.error)throw Error('Storage error');if(req.method==='PUT')return res.status(200).json({ok:true});if(!j.result)return res.status(404).json({error:'No backup yet'});return res.status(200).json(JSON.parse(j.result));}catch(e){return res.status(500).json({error:'Storage request failed'});}
};
