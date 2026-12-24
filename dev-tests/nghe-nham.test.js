// Các kiểu nghe nhầm chủ quán Bắp Bờm đã báo
const { chromium } = require('playwright'); const assert=require('assert');
const C=[['bắp ơi cho hai bánh đa thập cẩm ơi cho hai bún cá không','2 Thập cẩm (bánh đa), 2 Cá rô (bún)'],['Một 10 cẩm ba rô 35 K một 10 cẩm cá thu 45 K một cá rô 35 K','1 Thập cẩm cá rô 35k (bún), 1 Thập cẩm cá thu 45k (bún), 1 Cá rô 35k (bún)'],
['Một bún cá lòng 35 K một bún cá khô 45 K một bún đặc biệt năm lăm K','1 Lòng cá 35k (bún), 1 Cá rô 45k (bún), 1 Đặc biệt 55k (bún)'],
['Hai bún cá 010 hành','1 Cá rô (bún), 1 Cá rô (bún) [không hành]'],['hai cá rô 10 hành','1 Cá rô (bún), 1 Cá rô (bún) [không hành]'],['một cá thu 0 hành','1 Cá thu (bún) [không hành]'],
['Hai bún cá lóc một bún cá không một bún cá bò','2 Lòng cá (bún), 1 Cá rô (bún), 1 Cá bò (bún)'],
['một việt quất hai trà ơi hồng','1 Trà việt quất, 2 Trà ổi hồng'],['một trà ổi không đường','1 Trà ổi hồng [không đường]'],['10 cam ép','10 Cam ép'],['hai nâu một đá một nóng','1 Cafe sữa [+ nóng], 1 Cafe sữa [+ đá]'],['một lâu đá một chanh neo','1 Cafe sữa [+ đá], 1 Nước chanh leo'],['một nựu ép hai bạc xỉu','1 Lựu ép, 2 Bạc sỉu'],['một sữa tươi chân trâu đường đen','1 Sữa tươi trân châu đường đen'],
['Cho hai bát đặc biệt một trà tắc một trà ổi hồng hai trà đào','2 Đặc biệt (bún), 1 Trà tắc, 1 Trà ổi hồng, 2 Trà đào'],['một cá rô thêm dồi','1 Cá rô (bún) [thêm dồi sụn]'],['một cá rô thêm trả tròn','1 Cá rô (bún) [thêm chả tròn]'],
['24 thập cẩm','2 Thập cẩm (bún)'],['24 10 cẩm','2 Thập cẩm (bún)'],['2410 cẩm','2 Thập cẩm (bún)'],['210 cẩm','2 Thập cẩm (bún)'],['hai mươi bốn thập cẩm','24 Thập cẩm (bún)'],['24 bát thập cẩm','24 Thập cẩm (bún)'],
['một cá rô thêm cá dạ','1 Cá rô (bún) [thêm lòng cá]'],['một cá thu thêm cá không','1 Cá thu (bún) [thêm cá rô]'],['một cá thu không hành','1 Cá thu (bún) [không hành]'],['dạ cá rô hai bát','2 Cá rô (bún)']];
(async()=>{ const b=await chromium.launch(),p=await b.newPage(); await p.addInitScript(()=>{window.FIREBASE_CONFIG=null;}); await p.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p.waitForTimeout(300);
for(const [t,e] of C) assert.equal(await p.evaluate(t=>analyse(t,'ptt').r.items.map(lineText).join(', '),t),e,t); console.log('OK',C.length,'câu'); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
