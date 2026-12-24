// Thẻ "Đang lên đơn" hiện tổng tiền; chạm vào mở chi tiết từng món
const { chromium } = require('playwright'); const assert=require('assert');
(async()=>{ const b=await chromium.launch(), errs=[];
for(const [n,w,h,touch] of [['phone',430,932,true],['ipad',1024,768,true]]){ const c=await b.newContext({viewport:{width:w,height:h},screen:{width:w,height:h},hasTouch:touch}),p=await c.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(()=>{window.FIREBASE_CONFIG=null;});
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p.waitForTimeout(300); await p.evaluate(()=>{ enterSales('cs1'); S.orders=[]; ['hai bún cá rô thêm chả tròn một trà đào','một thập cẩm 40k không hành bàn 5','một cá thu mang đi hai nâu đá','đoàn 20 người 20 cá rô'].forEach(t=>handleUtterance(t,'ptt')); chipBusy=false; });
 await p.waitForTimeout(5500); const T=()=>p.$$eval('#colL .card',a=>a.map(x=>x.innerText.replace(/\s+/g,' '))); const t=await T(); console.log(n,t); for(const m of ['115.000đ','40.000đ','95.000đ','700.000đ']) assert(t.some(x=>x.includes(m)),m);
 await p.screenshot({path:'/tmp/g-'+n+'1.png'}); await p.tap('#colL .card.di:not(.group) .cbody'); await p.waitForTimeout(400); assert(await p.$('#colL .card .detail')); console.log((await p.textContent('#colL .detail')).slice(0,120)); await p.screenshot({path:'/tmp/g-'+n+'2.png'}); await c.close(); }
console.log('ERR',errs); assert(!errs.length); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
