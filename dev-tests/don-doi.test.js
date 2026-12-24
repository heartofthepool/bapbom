// Không lên đơn đôi khi nghe rảnh tay; từ gọi "Bắp ơi" bắt rộng hơn
const { chromium } = require('playwright'); const assert=require('assert');
(async()=>{ const b=await chromium.launch(), errs=[];
const run=async(name,steps,exp)=>{ const c=await b.newContext(),p=await c.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(()=>{ window.FIREBASE_CONFIG=null; window.SpeechRecognition=window.webkitSpeechRecognition=function(){ window.R=this; this.start=()=>{}; this.stop=()=>{ setTimeout(()=>this.onend&&this.onend(),10); }; }; window.say=(...s)=>R.onresult({results:s.map(([t,f])=>{ const r=[].concat(t).map(x=>({transcript:x})); r.isFinal=!!f; return r; })}); });
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p.waitForTimeout(250); await p.evaluate(()=>{ enterSales('cs1'); S.orders=[]; V.running=false; V.wantWake=true; V.start(); });
 for(const s of steps){ if(typeof s==='number') await p.waitForTimeout(s); else if(s==='end') await p.evaluate(()=>R.onend()); else if(typeof s==='function') await p.evaluate(s); else await p.evaluate(a=>say(...a),s); }
 await p.waitForTimeout(1700); const o=await p.evaluate(()=>S.orders.filter(o=>!o.deletedAt).map(o=>o.lines.map(lineText).join(', '))); console.log(name,o); assert.deepEqual(o,exp,name); await c.close(); };
const D='bắp ơi hai bánh đa thập cẩm', A='tiếp tục thử ngày hôm nay '+D, T='2 Thập cẩm (bánh đa)', R3='1 Cá rô (bún)';
await run('gửi lại cả câu ở kết quả sau, 9s',[[[A,1]],9000,[[A,1],[A+' nhé',1]]],[T]);
await run('phiên mới gửi lại, 7s',[[[A]],2000,'end',7000,[[A,1]]],[T]);
await run('nói lại vì tưởng chưa nghe',[[[D,1]],3500,[[D,1],[D,1]]],[T]);
await run('khách khác gọi giống hệt sau 13s',[[[D,1]],13000,[[D,1],[D,1]]],[T,T]);
await run('gửi lại + đơn mới',[[[A,1]],6000,[[A,1],[A+' bắp ơi một cá rô',1]]],[T,R3]);
await run('xóa rồi gọi lại',[[[D,1]],2000,()=>swDelete(S.orders[0].id),1000,[[D,1],[D,1]]],[T]);
await run('mảnh nháp gộp lại',[[['tiếp tục thử'],['bắp ơi hai bánh đa'],['thập cẩm']],2000,[[A]],2000,[[A,1]],500,[[A,1],['bờm ơi một cá rô',1]]],[T,R3]);
await run('hai máy cùng nghe',[[[D,1]],2000,()=>{ const o=clone(S.orders[0]); o.id='0'+o.id; o.dev='maykhac'; o.createdAt+=700; S.orders.push(o); dropTwins(); }],[T]);
await run('gọi rồi ngừng',[[['bắp ơi',1]],3000,[['bắp ơi',1],['một cá rô',1]]],[R3]);
await run('gọi rồi ngừng, câu sau là chuyện phiếm',[[['bắp ơi',1]],2500,[['bắp ơi',1],['hôm nay đông khách nhỉ',1]]],[]);
await run('phương án nghe thứ hai có từ gọi',[[[['đấy một cá rô','bắp ơi một cá rô'],1]]],[R3]);
const p=await b.newPage(); await p.addInitScript(()=>{window.FIREBASE_CONFIG=null;}); await p.goto('file://'+require('path').resolve(__dirname,'../index.html')); const K=t=>p.evaluate(t=>{ const a=analyse(t,'wake'); return a.kind+(a.r&&a.r.items.length?':'+a.r.items.map(lineText).join(', '):''); },t);
for(const w of ['Bắp ơi','bắc ơi','bấm ơi','gặp ơi','đắp ơi','cắp ơi','bắp bơi','bắp ới','bắp','bắp cho','Bờm ơi','bùm ơi','bầm ơi','bờm','bơm ơi','bớm ơi','bác ơi','ơi bắp','bắp ơi bắp ơi','alo bắp ơi cho']) assert.equal(await K(w+' hai cá rô'),'order:2 Cá rô (bún)',w);
for(const t of ['bác ơi cho cháu hai cá rô','bà ơi hai cá thu','bạn ơi một trà tắc','ăn bắp ngô không','hai cá rô ngon','anh ơi hai cá rô','bố ơi một cá thu','em ơi hai bát cá rô']) assert.equal(await K(t),'ignore',t);
console.log('ERR',errs); assert(!errs.length); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
