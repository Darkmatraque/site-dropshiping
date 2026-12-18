'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {products,shipping,freeShipping}=require('./products.js');
const key=process.env.STRIPE_SECRET_KEY||'', base=process.env.PUBLIC_URL||'', live=process.env.ENABLE_LIVE_PAYMENTS==='true';
const mode=key.startsWith('sk_test_')&&base?'test':key.startsWith('sk_live_')&&base&&live?'live':'demo';
const port=Number(process.env.PORT||3000), root=__dirname;
const files=new Set(['index.html','style.css','app.js','products.js',...products.map(x=>x.image),'assets/hero.webp']);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp'};
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
async function stripe(endpoint,params){const response=await fetch('https://api.stripe.com/v1/'+endpoint,{method:params?'POST':'GET',headers:{Authorization:'Bearer '+key,...(params?{'Content-Type':'application/x-www-form-urlencoded'}:{})},body:params});const data=await response.json();if(!response.ok){console.error('Stripe error:',data.error?.code||response.status);throw Error('Stripe est temporairement indisponible.')}return data}
async function body(req){let data='';for await(const chunk of req){data+=chunk;if(data.length>15000)throw Error('Requête trop grande.')}return JSON.parse(data)}
http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),route=url.pathname;
if(route==='/api/config'&&req.method==='GET')return json(res,200,{mode});
if(route==='/api/checkout'&&req.method==='POST'){
if(mode==='demo')return json(res,503,{error:'Le paiement réel n’est pas configuré.'});
let input;try{input=await body(req)}catch{return json(res,400,{error:'Requête invalide.'})}
const items=input?.items;if(!Array.isArray(items)||!items.length||items.length>products.length)return json(res,400,{error:'Panier invalide.'});
const seen=new Set();let total=0;const params=new URLSearchParams();
for(let i=0;i<items.length;i++){const {id,quantity}=items[i]||{},p=products.find(x=>x.id===id);if(!p||seen.has(id)||!Number.isInteger(quantity)||quantity<1||quantity>20)return json(res,400,{error:'Article ou quantité invalide.'});seen.add(id);total+=p.price*quantity;params.set('line_items['+i+'][price_data][currency]','chf');params.set('line_items['+i+'][price_data][unit_amount]',String(p.price));params.set('line_items['+i+'][price_data][product_data][name]',p.name);params.set('line_items['+i+'][price_data][product_data][metadata][sku]',p.id);params.set('line_items['+i+'][quantity]',String(quantity))}
const origin=base.replace(/\/$/,'');params.set('mode','payment');params.set('success_url',origin+'/?payment=success&session_id={CHECKOUT_SESSION_ID}');params.set('cancel_url',origin+'/?payment=cancel');params.set('locale','fr');params.set('shipping_address_collection[allowed_countries][0]','CH');params.set('shipping_options[0][shipping_rate_data][type]','fixed_amount');params.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]',String(total>=freeShipping?0:shipping));params.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]','chf');params.set('shipping_options[0][shipping_rate_data][display_name]',total>=freeShipping?'Livraison offerte':'Livraison standard');params.set('metadata[source]','noma-store');const session=await stripe('checkout/sessions',params);return json(res,200,{url:session.url});}
if(route==='/api/session'&&req.method==='GET'){const id=url.searchParams.get('id');if(mode==='demo'||!id||!/^cs_(test|live)_[A-Za-z0-9_]+$/.test(id))return json(res,400,{paid:false});const s=await stripe('checkout/sessions/'+encodeURIComponent(id));return json(res,200,{paid:s.payment_status==='paid'&&s.metadata?.source==='noma-store',mode})}
if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Méthode non autorisée.'});
const file=route==='/'?'index.html':route.slice(1);if(!files.has(file))return json(res,404,{error:'Page introuvable.'});
const filePath=path.join(root,file);if(!fs.existsSync(filePath))return json(res,404,{error:'Fichier introuvable.'});res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});if(req.method==='HEAD')return res.end();fs.createReadStream(filePath).pipe(res);
}catch(e){console.error(e.message);if(!res.headersSent)json(res,500,{error:'Une erreur est survenue. Réessayez.'});else res.end()}}).listen(port,()=>console.log('NOMA: http://localhost:'+port+' ('+mode+')'));
