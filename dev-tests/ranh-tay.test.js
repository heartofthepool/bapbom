// "Bắp ơi / Bờm ơi": khớp từ gọi và nghe rảnh tay qua Soniox (mic giả phát tiếng bíp)
const { chromium } = require('playwright'); const assert=require('assert');
(async()=>{ for(const loa of [false,true]){ const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}); const c=await b.newContext({viewport:{width:1024,height:768}}),p=await c.newPage(),errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(loa=>{ window.FIREBASE_CONFIG=null; window.LOA=loa; localStorage.setItem('bapbom_soniox_key','testkey-1234567890'); window.WS=[]; window.SAY=''; window.webkitSpeechRecognition=function(){ this.start=()=>{}; this.stop=()=>{}; };
 window.WebSocket=function(){ const s=this; s.sent=[]; s.readyState=0; WS.push(s); s.close=()=>{ s.readyState=3; }; const say=o=>s.onmessage&&s.onmessage({data:JSON.stringify(o)}); s.send=d=>{ s.sent.push(d); if(d===''){ setTimeout(()=>{ if(SAY) say({tokens:[{text:SAY,is_final:true}]}); say({tokens:[],finished:true}); },60); } }; setTimeout(()=>{ s.readyState=1; s.onopen&&s.onopen(); },50); }; },loa);
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p.waitForTimeout(400);
const K=(t)=>p.evaluate(t=>{ const a=analyse(t,'wake'); return a.kind+(a.r&&a.r.items.length?':'+a.r.items.map(lineText).join(', '):''); },t);
for(const t of ['Bắp ơi hai cá rô','Bờm ơi hai cá rô','bắt ơi hai cá rô','bơm ơi hai cá rô','Bếp ơi hai cá rô','ơi Bờm hai cá rô']) assert.equal(await K(t),'order:2 Cá rô (bún)',t);
for(const t of ['bác ơi cho cháu hai cá rô','một bát cá rô ngon quá','bà ơi hai cá thu','hôm nay ăn cá bò','bạn ơi một trà tắc']) assert.equal(await K(t),'ignore',t);
await p.evaluate(()=>{ enterSales('cs1'); S.orders=[]; autoMic(); }); await p.mouse.click(600,300); await p.evaluate(()=>{ SPK.ok=true; SPK.en=!!window.LOA; SPK.unlocked=true; SPK.seen={}; SPK.br=S.deviceBranch; }); await p.waitForTimeout(500);
const st=await p.evaluate(()=>[V.engine,V.wantWake,!!SX.stream,$('#micText').textContent]); console.log(st); assert(st[1]&&st[2]);
// giả lập mức tiếng: có tiếng 0,6s rồi im
await p.evaluate(()=>{ const v=SX.vad; window.LV=0.001; SX.vad=function(){ v.call(SX,LV); }; if(SX.ses){ SX.ses.abort(); SX.ses=null; } SX.nf=0.001; });
const talk=async(t,ms=700)=>{ await p.evaluate(t=>{ SAY=t; LV=0.1; },t); await p.waitForTimeout(ms); await p.evaluate(()=>{ LV=0.001; }); await p.waitForTimeout(2300); };
const O=()=>p.evaluate(()=>S.orders.map(o=>o.lines.map(lineText).join(', ')+' @'+o.eng));
await talk('Bắp ơi hai bún cá không'); assert.deepEqual(await O(),['2 Cá rô (bún) @Soniox']);
await talk('bác ơi cho cháu hai cá thu'); assert.equal((await O()).length,1);
await talk('Bờm ơi.'); console.log(await p.textContent('#micText')); await talk('một trà ổi hồng'); assert.deepEqual((await O())[1],'1 Trà ổi hồng @Soniox');
await talk('một cá bò'); assert.equal((await O()).length,2);
const n=await p.evaluate(()=>WS.filter(s=>s.sent.some(x=>String(x).includes('model'))).length); console.log('số lần gửi Soniox',n); assert(loa?n>=4:n===5);   // loa đang đọc thì không thu tiếng
const r=await (await p.$('#ptt')).boundingBox(); await p.evaluate(()=>{ SAY='ba thập cẩm'; }); await p.mouse.move(r.x+50,r.y+40); await p.mouse.down(); await p.waitForTimeout(700); await p.mouse.up(); await p.waitForTimeout(900); assert.equal((await O())[2],'3 Thập cẩm (bún) @Soniox');
console.log(await O(),'ERR',errs); assert(!errs.length); await b.close(); } })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
