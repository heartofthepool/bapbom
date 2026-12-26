# Bắp Bờm (repo bapbom) — app gọi món bằng giọng nói

## BÀN GIAO 26/12/2026 · đọc phần này trước

**Bối cảnh:** 2 quán bún cá của chị gái chủ repo, chỉ 2 quán này. **Đang test, chưa chạy thật.** Bảo mật vừa phải là được, quan trọng là có bản sao lưu. Ở lại GitHub Pages; nếu sau này đổi địa chỉ thì làm TRƯỚC khi in mã QR vì mã chứa địa chỉ web.

**Hai app một engine:** `bapbom` là gốc. Sửa ở đây, đẩy, rồi sang `hung-nhan-85` chạy `python3 dong-bo/dong-bo.py` và `python3 dev-tests/tao-huong-dan.py`, test, đẩy. Phần riêng mỗi quán nằm trong khối `<QUAN>`. Clone hai repo cạnh nhau. Cả hai đang ở bản `26/12 11:50`.

**Quy trình mỗi lần sửa:** tăng `APP_VER` → sửa → `bash dev-tests/kiem-tra.sh <test liên quan>` → xóa ảnh test (`git status` xem trước, đừng `git clean` khi còn ảnh mới chưa commit) → thêm dòng vào file này → commit, push → chờ GitHub Actions xanh. Chủ repo đã cho phép đẩy thẳng lên trang thật. Repo công khai: không ghi mật khẩu, khóa API, dữ liệu nhân viên thật.

**Việc tiếp theo, theo thứ tự**
1. **Sao lưu đầy đủ (chưa làm).** `case 'backup'` chỉ tải `S` (đơn đang nạp, menu, cài đặt). Thiếu các doc `config/*`: `nhanvien`, `cc-YYYY-MM`, `anh-*`, `chi-YYYY-MM`, `danhmuc`, `thu`, `dangnhap`. Không đưa `soniox`, `staff` (có khóa/tài khoản) vào file. Khôi phục phải gồm các phần đó và phải kiểm lại ở chế độ Firebase. Nên có thêm sao lưu tự động định kỳ. Xong thì sửa lại câu Sao lưu trong hướng dẫn.
2. **Máy chấm công khuôn mặt (mới bàn, chưa code).** Mục đích: chủ đỡ chấm tay, KHÔNG cần chống gian lận; tối đa khoảng 20 người. Hai hướng: (a) iPad Gen 6 trở lên / iPhone 8 trở lên / Android 10 trở lên chạy trang web nhận diện ngay trên máy (iPad mini 1, iPad iOS 12 không dùng được); (b) Hikvision DS-K1T320MFWX khoảng 2 triệu, đẩy sự kiện ISAPI/HTTP Listening qua Cloudflare Worker hoặc Orange Pi rồi ghi vào `config/cc-*`; chưa kiểm chứng máy gửi thẳng HTTPS và gửi kèm ảnh. Lưu ảnh lúc chấm 2–3 tháng, quên quét về thì tính giờ tan ca, xin nhân viên đồng ý. Đang chờ chủ repo chọn hướng.

**Chờ thử trên máy thật:** ô giờ/ô ngày trong form nhân viên trên iPhone (sửa CSS 26/12, chưa ai xác nhận) · in từ MacBook Safari · quét QR và lên đơn bằng iPhone · khóa 21h30–4h (lần đầu tối 26/12) · nút Chép chấm công từ Bắp Bờm trong app Hùng Nhàn.

**Chờ chủ quán cho thông tin:** tên chủ quán Hùng Nhàn để in phiếu lương (`SHOP.owner` trong `dong-bo/quan.js` bên đó) · địa chỉ 2 cơ sở Bắp Bờm · giá topping Bắp Bờm · giữ hay xóa dòng mẫu "Tết Nguyên đán" (tự tăng 10.000đ/bát 05–10/02/2027).

**Trước khi chạy thật:** đổi mật khẩu Quản trị và tài khoản quán, tắt chế độ demo, xóa đơn test, xóa chấm công demo ở Hùng Nhàn, đổi mã QR nếu từng gửi link cũ rồi mới in.

> Tách từ repo `heartofthepool/hung-nhan-85` ngày 24/12/2026 (commit 1a225d2). **Thương hiệu khác, dữ liệu phải tách hẳn.**
> - Bộ nhớ trình duyệt dùng tiền tố `bapbom_` vì hai app chung tên miền `heartofthepool.github.io`.
> - Firebase riêng: project `bapbom` (Firestore asia-southeast1, Email/Password).
> - Topping: cá thu, cá bò, cá rô, lòng cá/dạ cá, chả lăng, chả tròn, dồi sụn, chả cua. **Giá topping đang là giá tạm.**
> - Logo: `logo.png`, `icon-180.png`, `favicon.png`.
> - Tên gọi: "cá lòng" = "cá dạ" = "dạ cá" = Lòng cá; "cá không"/"cá khô" = Cá rô (`fixNear`). "một bún + topping/từ lạ" = bát riêng, không bỏ rơi.
> - Nghe nhầm: "24 + món" = 2 bún (24 thật: "hai mươi bốn", "24 bát") (`fixN4`); "10 cẩm", "210 cẩm" = thập cẩm; "ba rô" = cá rô.
> - "không" nghe thành số 0: "cá 010 hành" = cá không, một không hành (`fixZero`). Topping miễn phí không bao giờ thành bát riêng.
> - Nước: 13 loại theo biển menu + Trà đào (giá tạm 25k); `fixDrink`/`DRFIX` quy các cách gọi miền Bắc và nghe lệch về đúng món; đá/nóng/đường là ghi chú (`DNOTE`).
> - Từ gọi: "Bắp ơi", "Bờm ơi" (`fixWake`), không nhận "bác ơi". Rảnh tay với Soniox: `SX.vad` chỉ gửi khi có tiếng nói; gọi rồi ngừng thì câu kế trong 8 giây khỏi gọi lại (`SX.heard`).
> - Thẻ "Đang lên đơn" (cả thẻ đoàn) hiện tổng tiền `.ptag` trong `.prow`; chạm thẻ mở chi tiết giá từng món, tự đóng sau 10 giây. Test: `dev-tests/gia-tren-the.test.js`.
> - Tự cập nhật (`UPD`): so `APP_VER` với bản trên trang chính, tải lại khi máy rảnh. **Mỗi lần push phải đổi `APP_VER`**. Test: `dev-tests/tu-cap-nhat.test.js`.
> - Đơn chỉ thành ĐOÀN khi câu có chữ "đoàn". Trên 10 bát không có chữ đoàn: hỏi lại, đồng ý thì là đơn thường. "24 bún/bánh đa + món" = 2.
> - "công/cong/hông…" = "không"; "cộng" + đồ miễn phí = "không". Vuốt thẻ Đang lên đơn sang phải (`SW`) → XÓA, vào thùng rác 30 ngày, Hoàn tác được. Test: `dev-tests/vuot-xoa.test.js`.
> - Đơn đã xóa hôm nay: thẻ xám nhỏ `#rGone` dưới cột Đang ăn (`goneToday/goneHTML/undelete`), có giờ xóa, chạm xem chi tiết + Khôi phục; cũng có trong Lịch sử hôm nay và Thùng rác. Test: `dev-tests/the-da-xoa.test.js`.
> - Nghe rảnh tay: `trimChat` cắt chuyện phiếm sau món (≥3 từ lạ trong 9 từ), `WK/wakeText` khóa đơn sau 7 giây hoặc khi gặp chuyện phiếm; muốn gọi thêm phải nói lại "Bắp ơi". Nút giữ để nói không bị cắt. Test: `dev-tests/khoa-don.test.js`.
> - Loa đọc đơn mới (`SPK`, nút `#spkBtn`, chỉ iPad/máy tính): giọng vi-VN có sẵn của máy, bật/tắt từng máy (`bapbom_loa`), đang đọc thì ngừng nghe rảnh tay, đơn đổi món đọc "Sửa đơn". iOS cần một lần chạm sau khi mở app. Test: `dev-tests/loa.test.js` (giọng giả lập).
> - Chống đơn đôi: `DONE` (trình duyệt gửi lại nguyên câu), `createOrder` bỏ đơn nghe rảnh tay y hệt trong 10 giây, `dropTwins` khi hai máy cùng nghe. Từ gọi: `WAKE_RE`, "bắp/bờm + số" không cần "ơi", gọi rồi ngừng thì chờ 8 giây (`ARM`). `fixBun`: "ai cũng" = hai bún. Test: `dev-tests/don-doi.test.js`.
> - `fixCay`: "bún cá cay/chay" = cá rô, "cay" không phải topping (chỉ giữ không/ít/nhiều cay).
> - Loa đọc bằng đoạn thu sẵn `loa.bin` (940 cụm, `PK`), trễ ~0,25 giây, đã nén + tăng âm. Món/topping mới thêm vào menu chưa có đoạn thu → cả đơn đó đọc bằng giọng của máy; thu lại: `dev-tests/loa-cum-tu.js` + `lam-loa.py`, rồi tăng `?v=` trong `PK.URL`. Test: `loa-thu-san.test.js`.
> - Chấm công (`CC`, màn hình `#cham`, ô dưới Quản Trị, cần mật khẩu): Firestore `config/nhanvien` + `config/cc-YYYY-MM` (dùng rules sẵn có của config/*), mỗi ô ghi riêng bằng merge. Mỗi ngày công chụp lại giờ ca + lương lúc chấm. Tiền = giờ đến→về thực tế × lương giờ, không trừ phạt muộn, không trừ nghỉ giữa ca. Test: `dev-tests/cham-cong.test.js`.
> - Quản trị có thêm nút Nhân viên, Lương (mở `#cham`). Lương tháng cộng đủ số phút rồi mới làm tròn (`raw`). Đi muộn = lớp `.late`/`.ccc.lt` màu đỏ.
> - Ca làm: nhân viên có `ca` (s sáng / c chiều / n cả ngày) và `t` = giờ riêng từng ca; bấm giữ ô ngày để đổi ca riêng ngày đó (mỗi ngày công lưu `ca`). Dữ liệu cũ không có `ca` thì đoán theo giờ (`ccCaOf`).
> - Cả ngày = làm cả 2 ca (`a,b` ca sáng; `a2,b2` ca chiều), khoảng nghỉ giữa hai ca không tính công; ngày công bản cũ ghi liền mạch thì `ccSec` tự tách bỏ 13h–16h. Giờ mặc định `CC_DEF`: sáng 5h–13h, chiều 16h–21h. Lương đã giữ: `hd` số ngày, `hm` số tiền (nhập ngày thì tự tính), chỉ hiển thị, CHƯA trừ vào lương tháng. Ghi Firestore bằng `mergeFields` để thay nguyên ô.
> - Phụ cấp tháng (`ccAllow`): chuyên cần (0 ngày nghỉ), thâm niên (đủ 1 năm theo `start`, không nhân số năm), trách nhiệm (nghỉ 1–2 ngày chưa trừ, nghỉ 3 ngày trừ 500k, mỗi ngày sau đó trừ thêm 200k đến khi hết). Mức chung `CC.cf`, mức riêng `staff.am`, cả hai áp dụng TỪ tháng sửa. Ngày không ai được chấm = quán nghỉ (`ccShutHow`), đặt tay bằng cách bấm vào ngày. Vào làm/nghỉ việc giữa tháng: không tự có chuyên cần, trách nhiệm. Thưởng ngày = `tg` trong ô ngày. Xóa nhân viên = `del`, sau 30 ngày `ccPurge` xóa tên. Test: `dev-tests/phu-cap.test.js`.
> - Ảnh nhân viên: ảnh nhỏ 144px `av` trong hồ sơ, ảnh lớn Full HD (JPEG ≤ ~675 KB) ở `config/anh-<id>`, chỉ tải khi bấm xem; nén trên máy bằng `ccShrink`; xóa hẳn cùng `ccPurge`. Test: `dev-tests/anh-nv.test.js` (cần 3 ảnh mẫu).
> - Thanh toán lương (`ccPayDialog`): ghi nhớ đã trả ở `p.<id>.paid={a,t}`, không chuyển tiền. Lương đã giữ KHÔNG BAO GIỜ cộng/trừ vào lương tháng, chỉ hiển thị (chủ quán quyết định trả khi nghỉ việc). Cho nghỉ việc hỏi ngày nghỉ `offAt` và số ngày báo trước `nb`.
> - Cuộn trong Chấm công: mỗi tab chỉ MỘT khung cuộn (`#ccGridWrap` cho lưới, `#ccBody` cho tab khác). Không lồng overflow-x trong trang cuộn dọc (iOS kẹt cử chỉ). Test: `dev-tests/cuon-cham-cong.test.js`.
> - In lương (nút In ở Thống kê): `ccSheet` bảng cả quán, `ccSlip` phiếu một người = đúng 1 trang A4 ngang; xem trước ở `#prt`, in bằng `window.print()` + `@page{size:A4 landscape;margin:0}`. Tên chủ quán `CC_OWNER`, tên quán `CC_SHOP`. Test xuất PDF: `node dev-tests/in-luong.test.js ảnh.jpg`.
> - **Bảo vệ** (tick ở form nhân viên `isbv`; `staff.ca='bv'`, theo tháng `am[tháng].role='bv'`, mức riêng `am[tháng].bv`, mặc định `CC_BV`=7.000.000): 7h–18h, chỉ đi làm/nghỉ, không giờ, không muộn, không phụ cấp; lương trọn tháng dù nghỉ, tháng chưa có công nào = 0đ. Bấm giữ → `ccGuardDay` ghi lý do nghỉ vào `cc-YYYY-MM.w`. Test `bao-ve.test.js`.
> - **In trên iPhone/iPad** (`CC_IOS`): KHÔNG dùng `window.print` (Safari chèn URL ở chân giấy, chậm, `zoom` làm chữ phình). `ccPaint` vẽ `.pg` lên canvas 250dpi → `ccPdf` gói JPEG thành PDF khổ dọc, nội dung xoay 90° → `navigator.share({files})`; xem trước là ảnh của chính trang đó. Lỗi thì quay về `window.print`. Máy tính/Android vẫn `window.print`. Test `in-iphone.test.js`.
> - **Không còn “quán nghỉ”** (25/12, chủ quán yêu cầu): ngày đã qua mà không tích = **vắng mặt**, trừ chuyên cần/trách nhiệm như nghỉ. Chỉ miễn cho ngày trước `staff.start` và sau `offAt`. Trường `x` cũ trong `cc-YYYY-MM` không dùng nữa. Phiếu in: “muộn” là viên thuốc đen chữ trắng.
> - **13h–16h luôn bị trừ** (`CC_NT`, `ccRest` trong `ccCalc`) kể cả khi chấm một ca kéo qua trưa; chỉ miễn phần nằm trong giờ ca đã xếp của bạn đó.
> - **Lý do**: đi muộn lưu ở ô ngày `ly:{t,n}` (mẫu `CC_LY`), chỉ hiện khi có muộn; nghỉ dùng `ccGuardDay` + `w` cho mọi nhân viên (nút “Nghỉ, ghi lý do”). Hiện ở Thống kê và phiếu in (cắt ngắn bằng `ccCut`). Test `ly-do.test.js`.
> - **Bố cục Chấm công 4 tab** (25/12 20:40): Chấm công · Phiếu lương (`slip`, `ccSlips`/`ccDetail`, mở một người một lúc qua `CC.open`, đáy `#ccFoot` có In phiếu độc lập `pall` + In tổng `psum`) · Thống kê (`ccStat`, chỉ số chung, KHÔNG liệt kê từng người) · Nhân viên (có nút Mức phụ cấp). Bỏ `ccPrintDialog`, `ccPay`. Rê chuột trên lưới: `ccHover`. Test `phieu-luong.test.js`.
> - Ô chấm luôn ghi ca (`ccShift1`). Form nhân viên có tick `rs` đổi hàng loạt ngày đang chấm ca khác; `ccSpan` chia lại ca kéo dài (chiều 5h30–21h → cả ngày) để không cộng buổi sáng hai lần. Test `ca-lam.test.js`.
> - **Quán nghỉ đặt tay** (25/12 21:20, chủ quán xin lại): `cc-YYYY-MM.q.{cơSở}.dNN` = n/s/c, đặt trong hộp bấm giữ (`ccQBox`), áp dụng cả cột (đang lọc cơ sở nào thì chỉ cơ sở đó). Mọi phép tính đọc công qua `ccMark` (đã trừ quán nghỉ), KHÔNG đọc thẳng `CC.marks`; `ccFree` = không tính vắng. Màu ô: xanh đủ, đỏ muộn ngày thường, cam muộn trong ngày quán nghỉ 1 ca (chủ quán chốt), vàng quán nghỉ 1 ca, xám quán nghỉ; về sớm = xanh viền vàng. Test `quan-nghi.test.js`.
> - **Lương thử việc** (25/12 22:15): `CC_TV` 25.000đ/giờ, 7 ngày CÔNG đầu từ `staff.start` (không khai ngày thì không có), riêng từng người `staff.tv={r,n}`, n=0 = tắt. Áp lúc tính trong `ccMark` (k.tv, k.r), KHÔNG ghi vào ô; ô gốc đọc bằng `ccMark0`. Chỉ xét `CC_TVW`=30 ngày lịch từ ngày vào làm. Bảo vệ không áp dụng. Test `thu-viec.test.js`.
> - **Phạt** (25/12 22:40): tick nhỏ trong hộp chấm công, `cc-YYYY-MM.f.{id}.dNN={t}` (`CC.fn`), KHÔNG trừ tiền; in ở chân phiếu với ô trống “Mức trừ”, quá 4 dòng thì sang tờ sau (`ccFinePage`). Phiếu lương (xem và in) + bảng lương in KHÔNG ghi chữ “Bảo vệ” (chủ quán yêu cầu). Test `phat.test.js`.
> - **Khóa theo loại máy** (25/12 23:00, `LK`, `devKind`): laptop tự đăng xuất Quản trị/Chấm công sau 5 phút không dùng, khi máy ngủ (đồng hồ 1s bị hụt >20s) hoặc đóng tab; iPad không có đường vào Quản trị/Chấm công, không có nút ⌂; điện thoại lên đơn không mật khẩu, mỗi lần vào Quản trị/Chấm công đều hỏi. `authIn` = phiên đăng nhập (vào màn), `authFresh` = vừa gõ mật khẩu (thao tác nguy hiểm). Test `khoa-may.test.js`; test nào nhảy ngày giờ thì đặt `LK.MAX=LK.GAP=1e15`.
> - **In trên Safari máy Mac** (`CC_SAF`): in từ cửa sổ riêng about:blank (`ccPrintWin`), dựng bằng DOM, KHÔNG document.write (nó gán địa chỉ app, Safari in link ra chân giấy; bản 23:20 dùng iframe bị vậy). Ảnh trang xoay sẵn cho khổ dọc, rộng 90% vì Safari tự chừa lề (tờ in thật 25/12 mất ~10mm mép). Có nút Tải PDF. Test `in-mac.test.js`.
> - Form nhân viên có tick **Trách nhiệm** (`trk`): bỏ tick = `am[tháng này].tr=0`, phiếu ẩn hẳn dòng này (`z.al.tr.none`). Test `trach-nhiem.test.js`.
> - **Thu chi** (26/12 00:30, màn `#tc`, mã `tc*`): không mật khẩu, iPad không có. Chi = `config/chi-YYYY-MM.e`, danh mục + giá nhớ = `config/danhmuc.c`, thu đã chốt từng ngày = `config/thu` (tránh tải lại đơn cũ, đỡ tốn lượt đọc Firestore; hôm qua + hôm nay tính thẳng từ đơn; `tcThuSync` sửa ngày lệch khi Quản trị xóa/khôi phục đơn). Lương nhân viên tự thành một dòng mỗi tháng (`tcPay`, tính từ `CC`, không ghi vào chi; hôm nay/tuần này không chia lương). 24 danh mục chủ quán đưa được app tự thêm một lần (`TC_DM`, `tcSeed`, cờ `danhmuc.v`). Khoản chi `u:''` = nhập thẳng tổng tiền, mục có đơn vị vẫn chọn được (tự nhớ kiểu nhập lần trước), biểu đồ giá bỏ qua các khoản này. Đơn vị tự thêm: `danhmuc.us`. Thẻ màu cơ sở trên từng khoản (`tcMove` đổi nhanh), cơ sở đang làm nhớ theo máy (`TC.wb`, `bapbom_tc_cs`). Biểu đồ SVG tự vẽ (`tcDraw`). Test `thu-chi.test.js`.
> - Đã bỏ ý tưởng chừa mặt sau cho máy in 2 mặt (chủ quán tự chọn 1 mặt trong popup in).
> - **Trang hướng dẫn** `huong-dan.html` (link nhỏ cuối trang chủ): KHÔNG sửa tay, sửa nội dung trong `dev-tests/tao-huong-dan.py` rồi chạy lại. Ảnh trong `huong-dan/` chụp bằng `dev-tests/chup-huong-dan.js` (dữ liệu và tên giả, số đỏ khớp danh sách chú thích). Đổi tính năng hay quy tắc lương thì phải sửa hướng dẫn theo. Kiểm thử: `huong-dan.test.js`.
> - **Máy order của nhân viên** (`OP`, màn `#qrs`, `#op`, `#opNight`): chạm logo trang chủ → QR lớn theo cơ sở (`#nv=` có `o:1`, dùng chung tài khoản `config/staff`, cố định tới khi bấm Đổi mã QR). Quét → điền tên → chỉ màn đơn: `show()` chặn mọi màn khác, đổi cơ sở/thoát cần mật khẩu. Phiên ở localStorage `bapbom_op` + trong hash; danh sách ở Firestore `config/dangnhap`. Thu hồi = `rv`, chặn phía app theo máy (không phải rules). 21h30–4h giờ VN che kín (`opNightAt`). Đơn có `by`, `byId`, `ed`. Link iPad (`#nv=` không có `o`) giữ như cũ. Test: `nhan-vien-order.test.js`.
> - **Hùng Nhàn 85 dùng chung engine này** (từ 26/12). Phần riêng từng quán nằm trong khối `/*<QUAN>*/ … /*</QUAN>*/` (`SHOP`, menu gốc, Firebase, `ensureMenu`, `ensureWake`, `WAKE_RE`); ngoài khối này không được ghi cứng tên quán hay khóa `bapbom_`. Sửa engine xong: đẩy repo này, rồi sang `hung-nhan-85` chạy `python3 dong-bo/dong-bo.py`, chạy test, đẩy.
> - **Lương sáng/chiều khác nhau** (người làm cả ngày): `staff.rc` = mức chiều, `staff.rate` = mức sáng; ô chấm cả ngày chụp `r` + `rc`, ô chỉ có ca chiều thì `r` là mức chiều. Mọi chỗ tạo ô chấm đi qua `ccMk(ca,z,r,rc)` và `ccPair`. Test: `luong-hai-ca.test.js`.
> - Còn thiếu: địa chỉ cơ sở, menu bát và giá.
> - Phần dưới là tài liệu của app gốc, tên quán/link/Firebase trong đó là của Hùng Nhàn 85.

---

# BÀN GIAO DỰ ÁN — Web app gọi món bằng giọng nói "Bún cá cay Hùng Nhàn 85"

> File này dùng để tiếp tục làm việc ở đoạn chat mới. Hãy gửi kèm file này (hoặc bảo Claude clone repo `heartofthepool/hung-nhan-85` và đọc `HANDOFF.md`).
> Cập nhật: 01/11/2026 · Phiên bản app: **01/11 22:45** (hiện ở dòng chữ nhỏ dưới màn hình chính).

---

## 1. Tổng quan

- **Chủ dự án:** Tuấn Anh (GitHub `heartofthepool`). Xưng hô: gọi là "bro", tự xưng "tôi", nói tiếng Việt.
- **Quán:** Bún cá cay **Hùng Nhàn 85** (trước đây spec ghi "Cậu Đoành" — đã đổi hết). Có 2 cơ sở:
  - **CS1: 55B Phan Đăng Lưu**
  - **CS2: 59 Trần Nhân Tông**
- **Mục tiêu:** nhân viên nói vào iPad để lên đơn ("Bếp ơi hai bún cá rô…"), bếp xem đơn theo thứ tự trên màn hình 2 cột, nhiều iPad đồng bộ realtime, chủ quán xem báo cáo từ xa trên iPhone.
- **Spec gốc:** file `App_order_tu_dong_v4.docx` (đã có ở chat cũ). App hiện tại đã vượt spec ở nhiều điểm theo yêu cầu bổ sung liên tục — **file này là nguồn đúng nhất**.

## 2. Đường dẫn quan trọng

| Thứ | Ở đâu |
|---|---|
| App chạy thật (HTTPS) | **https://heartofthepool.github.io/hung-nhan-85/** |
| Repo | https://github.com/heartofthepool/hung-nhan-85 (public, nhánh `main`, GitHub Pages từ `main` / root) |
| Firebase project | `hungnhan85-bd9ca` (Firestore + Authentication Email/Password, gói Spark miễn phí) |
| Bản xem trước trên claude.ai | artifact "Hùng Nhàn 85 · Gọi món giọng nói" — **không có mic** (khung xem chặn micro), chỉ để xem giao diện |

**Đẩy code lên GitHub:** Claude GitHub App đã được cài cho repo này → trong chat mới gọi `add_repo` (owner `heartofthepool`, repo `hung-nhan-85`, access `push`), clone rồi `git push` bình thường. GitHub API bật Pages bị proxy chặn — Pages đã bật sẵn, không cần làm lại.

## 3. Cấu trúc repo

```
index.html                 ← TOÀN BỘ app (1 file, ~2200 dòng: HTML + CSS + JS thuần ES5/ES2015, không build)
vosk.js                    ← thư viện vosk-browser (Apache 2.0) — nhận diện offline
vosk-vn-lite-0.3.tar.gz    ← gói tiếng Việt bản nhẹ 18MB (Gr.fst thay bằng FST rỗng giữ bảng từ) — MẶC ĐỊNH
vosk-vn-small-0.3.tar.gz   ← gói tiếng Việt đầy đủ 33MB (vosk-model-small-vn-0.3, đã bỏ file rác ._*)
firestore.rules            ← quy tắc bảo mật (đã dán vào Firebase): chỉ user đăng nhập mới đọc/ghi orders/* và config/*
THIRD_PARTY.md, LICENSE-vosk-model.txt
dev-tests/                 ← script test Playwright (chạy: cd dev-tests && node <file>.test.js)
  mockfb.js                ← Firebase giả lập (compat API) để test đồng bộ 2 iPad không cần mạng
  *.test.js                ← test parser, giá, bàn, đoàn, thập cẩm, bún-vs-4, hiệu ứng/khóa, đồng bộ
HANDOFF.md                 ← file này
```

> Môi trường sandbox của Claude **không truy cập được** gstatic/firestore/npm/pypi — chỉ GitHub (qua git proxy). Vì vậy test Firebase luôn dùng `mockfb.js`. Khi test local, app dùng cấu hình Firebase nhúng sẵn và tự rơi về chế độ "dữ liệu trên máy" sau khi tải SDK thất bại (có toast đỏ "Không tải được Firebase" — chỉ xuất hiện trong sandbox).

## 4. Kiến trúc trong `index.html`

Các khối chính (tìm theo comment `/* ====`):

1. **utils** (`norm`, `stripD`, `ymd`, `money`, `kmoney`…).
2. **DEFAULT_MENU / defaults()** — menu, lịch đặc biệt mẫu, settings, chi nhánh.
3. **DB** (load/save localStorage) + **migration** khi load (đổi tên Cậu Đoành→Hùng Nhàn 85, thêm `short`, thêm nước lọc, chả tròn/dài, wake word "chị nghĩa ơi", món thập cẩm…). Các hàm `ensureWake()` / `ensureMenu()` chạy cả khi nhận config từ Firebase, có cờ `wakeAdded2`, `tcAdded` để không thêm lại nếu chủ quán đã xoá.
4. **FB (Firebase sync)** — xem mục 6.
5. **Bộ hiểu đơn (parser)** — `KWS` từ khoá, `FIX` sửa nghe nhầm, `fixThapCam`, `parseNum` (có hàng trăm), `buildVocab`, `tokenize`, `parseItems`, `editOrder/doAdd/doRemove/doReplace`, `extractTime`, `extractGroup`, `extractTable`, `analyse`, `handleUtterance`, `createOrder`, `confirmBig`.
6. **Âm thanh** `beep(ok)` ("ting"/"tè").
7. **Giọng nói**: `V` = Web Speech API (vi-VN, continuous, 5 alternatives); `VK` = Vosk offline. Lúc boot: `if(voiceEngine()==='vosk') V=VK;`.
8. **Sales UI**: `renderSales`, `cardHTML/groupHTML/servedHTML/detailHTML`, hiệu ứng `snapCards/animateCards/ghost`, `markOk`, `undo`, `autoHide`, `hiddenDialog` (Lịch sử hôm nay), nút giữ để nói (`holdStart/endHold`, có fallback touch cho iOS 12).
9. **Admin UI**: `admOverview`, `admReport`, `admMenu`, `admSpecial`, `admSettings`, `admTrash`, CSV, sao lưu.
10. **Boot**: `DB.load(); buildVocab(); markPhone(); FB.boot() / afterReady()`.

CSS: phần chính ở đầu `<style>`; **các khối override quan trọng nằm cuối `<style>`** (kích thước nút `--bw/--bf`, tông màu thẻ, ô mic hiện kết quả, chi tiết khi chạm, cuộn nảy, báo cáo hôm nay).

## 5. Quy tắc hiểu câu nói (đã chốt với chủ quán)

**Từ kích hoạt** (Cài đặt, cách nhau dấu phẩy): `ơi bếp, bếp ơi, chị nghĩa ơi`. So khớp mờ (bếp/bết/bép, ơi/hơi/ời…), ở bất kỳ đâu trong câu. Chỉ nghe được chữ "bếp/nghĩa" ở đầu câu → chỉ lên đơn nếu khớp menu, không thì im lặng. Nút **GIỮ ĐỂ NÓI** không cần từ kích hoạt.

| Quy tắc | Ví dụ → kết quả |
|---|---|
| Mặc định **bún** nếu không nói | "1 tô cá rô" → 1 Cá rô (bún) |
| Bánh đa | "hai bánh đa cá bống", "bánh đa thay bún" |
| **Topping sau tên món, không có "thêm" = trộn trong bát (không tính tiền)** | "cá rô chả tròn" → Cá rô + CHẢ TRÒN |
| Có số/“bát” trước topping = **bát riêng** (giá bát tự chọn 35k) | "một bát cá rô và một bát chả" → 2 bát |
| "thêm X" = **tính tiền topping** | "một cá rô thêm chả tròn" → 45k |
| Không/ít/nhiều/bỏ | "không hành", "ít bún", "nhiều rau" |
| Chia bát | "hai bún cá rô, một bát không hành" → 1 thường + 1 không hành |
| Mang đi | "mang đi / mang về / gói" |
| Số đếm có hàng trăm | "một trăm hai mươi", "hai trăm linh năm" |
| **4/bốn đứng sát trước tên món = "bún"** (Safari nghe "bún" thành "bốn") | "4 thập cẩm" → 1; "cho 4 bát 4 thập cẩm" → 4; "bốn bát/bốn tô/bốn bún…" → 4; "4 đặc biệt bánh đa" → 4 |
| **"10 cẩm" = thập cẩm** (Safari đổi "thập" thành 10) | "bún 10 cẩm", "10cẩm", "10 câm", "mười khẩm", "tập cẩm"… |
| **Giá riêng khi nói giá** (giá mỗi bát) | "1 bún thập cẩm 40k", "40 nghìn", "40.000đ", "giá 50 ngàn" → nhãn GIÁ 40K |
| **Giờ** | "lúc bảy giờ rưỡi", "7 giờ 30", "8h", "chín giờ mười lăm phút", "mười giờ kém mười lăm". Lưu ý "bảy giờ hai mươi cá rô" = 7:00 + 20 bát (muốn 7:20 thì thêm "phút") |
| **Số bàn** | "bàn 5", "bàn số 12", "bàn năm" → nhãn BÀN dưới thẻ |
| **Đoàn**: câu có "đoàn / tập thể / khách đoàn / đoàn khách / tour" | "chiều nay có đoàn 50 người" → thanh ĐOÀN 50 (không hỏi lại; >300 bát mới coi là nhầm) |
| Đơn **11–60 bát** (không nói "đoàn") | hỏi "Có chắc bạn order xx bát không?" → đồng ý = đơn đoàn |
| Đơn **>60 bát** | coi là nói nhầm, không lên đơn |
| Chống trùng | Safari gửi lặp câu (nháp + chốt, cộng dồn) → gộp; cùng câu trong 5s ở chế độ nghe liên tục bị bỏ (PTT thì không chặn) |
| Sửa đơn (giữ nút SỬA) | "thêm một lon coca", "bỏ hành", "bỏ một cá thu", "sửa cá rô thành cá thu", "sửa thành mang đi", "hủy đơn", "bàn 7" |
| Gọi thêm món nấu cho đơn đang ăn | tạo thanh "GỌI THÊM" ở cột trái; Xong → gộp vào đơn gốc. Đồ uống cộng thẳng |

**Quyết định đã xác nhận:** bát trộn không cộng tiền; bát chả riêng = giá bát tự chọn 35k; giá topping mẫu 10k (chả tròn/chả dài/cá rô), 15k cá thu, 5k thêm bún/bánh đa; nước lọc tạm 10k; giá nói ra là **giá mỗi bát**.

## 6. Firebase / đồng bộ

- Config nhúng trong `index.html` (`FIREBASE_CONFIG`, project `hungnhan85-bd9ca`). Trên domain claude.ai thì tự tắt.
- SDK compat v10.14.1 tải động từ gstatic. Firestore `enablePersistence` (offline).
- Dữ liệu: `orders/{id}` (mỗi đơn 1 doc, toàn bộ object đơn), `config/main` = `{json: <chuỗi JSON menu/specials/branches/pw/settings chung>}`.
- Lắng nghe đơn từ đầu ngày hôm qua; Quản trị tải lịch sử 400 ngày (`FB.loadHistory`), dọn thùng rác >30 ngày.
- Đẩy thay đổi bằng diff JSON (`FB.synced`), xoá hẳn chỉ qua `FB.removeOrders` (dữ liệu mẫu, thùng rác).
- **Đăng nhập tài khoản quán 1 lần**: lưu email/mật khẩu trong localStorage (`hn85_acc`, base64), Safari mất phiên → tự đăng nhập lại ngầm; mất mạng → không chặn bán hàng. Màn đăng nhập chỉ hiện khi đổi mật khẩu hoặc bấm "Ngắt kết nối máy này".
- Bộ nhớ máy chỉ giữ đơn 2 ngày (`hn85_fb_cache_v1`).
- Thiết lập theo máy (không đồng bộ): `deviceBranch`, `kiosk`, `voiceEngine`, `voskFull`, `counter`.
- Mỗi máy bán hàng chỉ thấy đơn của **cơ sở đang chọn** (`brOf(o)===S.deviceBranch`).
- Máy khác làm đơn di chuyển → máy này **khóa bấm Sửa/Xong 1 giây** (`renderCause='remote'`, `setLock`). Cùng máy bấm liên tục thoải mái.

localStorage keys: `caudoanh_order_v1` (chế độ không Firebase), `hn85_fb_cache_v1`, `hn85_acc`, `hn85_auth` (thời điểm nhập đúng mật khẩu Quản trị), `vkCached`.

## 7. Giao diện (đã chốt)

**Màn hình chính** (nền tối): logo vector (trace từ JPG, khói bay/lá rung), 3 ô dọc: **CS1: 55B Phan Đăng Lưu**, **CS2: 59 Trần Nhân Tông**, **Quản Trị**; dòng phiên bản nhỏ ở dưới.

**Bán hàng:**
- Mở app vào thẳng màn bán hàng (nhớ cơ sở). Không còn màn "chạm để bắt đầu"; nếu iOS đòi cử chỉ thì lần chạm đầu tiên sẽ bật mic.
- Đầu trang: ⌂ (về màn chính — **cần mật khẩu Quản trị**), ô **📍 CS1: 55B Phan Đăng Lưu ▾** (bấm để đổi cơ sở: điện thoại không cần mật khẩu, iPad cần), ô mic **● Đang nghe** (kết quả câu vừa nghe hiện trong ô này 10s rồi trở lại), **Báo cáo hôm nay** (chỉ điện thoại; doanh thu ẩn bằng dấu chấm, chạm mới hiện; gọn 1 màn hình), Hoàn tác (điện thoại = ↶).
- iPad: 2 cột **Đang lên đơn 2/3** | **Đang ăn 1/3**. Điện thoại: xếp trên/dưới.
- Thẻ thường: nhãn **BÚN** (đen) / **BÁNH ĐA** (tím) trước tên món; chip ghi chú; nhãn GIÁ, BÀN. Nút SỬA/XONG phủ kín chiều cao thẻ, cùng chiều ngang mọi thẻ (`--bw` iPad 104px, điện thoại 64px), chữ Oswald.
- **Tông màu đậm nhạt**: tại quán = xanh dương (nền nhạt, SỬA xanh nhạt, XONG xanh đậm); mang đi = xanh lá; đoàn = tím; gọi thêm = viền cam.
- Thanh **ĐOÀN 50 · 7:30 · BÀN 3** cao ~1/3 thẻ thường, luôn trên cùng; Xong → hỏi "Đã phục vụ đoàn xong?".
- Cột Đang ăn: thẻ gọn (chỉ "2 Cá rô · 1 Coca — 85.000đ", không bún/bánh đa/ghi chú). Nút **Lịch sử hôm nay (n)** mở danh sách đơn đã xong/hủy trong ngày (có "Đưa lại").
- **Chạm vào thẻ** → mở rộng chi tiết (từng món, bún/bánh đa, ghi chú, tiền từng món, tổng) — 10s tự thu.
- Hiệu ứng: Xong ở cột trái → thẻ bay sang (iPad) / rơi xuống (điện thoại); Xong ở cột phải → thẻ chui lên biến mất, các thẻ dưới trượt lên.
- Danh sách luôn cuộn nảy được (iOS) kể cả khi ít đơn.
- Nút **GIỮ ĐỂ NÓI** chiếm hết đáy; khi giữ, thanh cao lên và chạy chữ theo lời nói (giữ SỬA trên thẻ cũng dùng thanh này). Chạm nhanh → chữ trong nút đổi thành "Giữ nút để nói / Thả tay ra để chốt đơn" 2,6s.
- **Mic:** iPad luôn nghe; điện thoại mặc định tắt ("Bấm để nghe"); ra màn hình chính → tắt mic, iPad quay lại tự nghe.
- **Mật khẩu Quản trị:** iPad nhớ 5 phút, điện thoại nhớ hết ngày. Mặc định `1234`, bắt đổi lần đầu (lưu băm SHA-256 trong config chung).

**Quản trị** (nền tối): đầu trang là địa chỉ cơ sở (bấm để chọn CS1/CS2/Tất cả). Tab: Tổng quan (dạng dòng), Báo cáo (ngày/tháng/năm, xoá ngày/đơn → thùng rác 30 ngày, chế độ demo, CSV), Menu & giá (tên báo cáo + tên hiện trên thẻ, giá, tên gọi khác, nhóm; đồ uống có "loại cụ thể" + "chỉ ghi tên loại"; topping; ô **Thử câu lệnh**), Lịch đặc biệt (+X nghìn, +X%, giá riêng), Cài đặt (tự ẩn 60 phút, từ kích hoạt, chi nhánh + "máy này", mật khẩu, nhận diện giọng nói & gói Vosk, sao lưu/khôi phục, dữ liệu mẫu, ngắt kết nối Firebase), Thùng rác.

## 8. Menu hiện tại

Bát (bún hoặc bánh đa cùng giá): Đặc biệt 55k · Cá thu 45k · Thập cẩm cá thu 45k · Cá rô 35k · Thập cẩm cá rô 35k · Cá bò 35k · Thập cẩm cá bò 35k · Cá bống 35k · Thập cẩm cá bống 35k · **Thập cẩm 35k** (mới) · Tự chọn 35k.
Đồ uống: Trà sâm dứa 5k · Trà tắc 10k · Nước ngọt 15k (coca, pepsi, 7up, sting, fanta, bò húc, mirinda — hiện tên loại) · Nước lọc 10k (tạm) · Bia 15k (hà nội, tiger, sài gòn, heineken, trúc bạch) · Rượu 30k.
Topping (giá mẫu): Chả tròn 10k, Chả dài 10k, Chả 10k, Cá rô 10k, Cá thu 15k, Bún 5k, Bánh đa 5k; miễn phí: hành, rau, ớt, cay, giá, chanh, mắm tôm, nước, dọc mùng, cà chua.

## 9. Thiết bị & giới hạn đã biết

- **Nhận diện của Safari cần iOS/iPadOS 14.5+** và bật *Cài đặt → Cài đặt chung → Bàn phím → Đọc chính tả*; cần mạng.
- **iPad Air 1 (iOS 12.5.8)** của quán không có nhận diện → app tự dùng **Vosk offline**. Đã sửa lỗi `EventTarget` (iOS <14) bằng `patchET()`, thêm thanh tiến trình, gói nhẹ 18MB. **Chưa xác nhận Vosk chạy được trên Air 1** (lần thử trước kẹt ở "Đang nạp gói tiếng Việt"; bản gói nhẹ chưa được thử lại). Đề xuất: Air 1 làm màn hình bếp.
- Khuyến nghị mua máy order: **iPad Gen 9 cũ** (~4–6 triệu, có jack 3.5mm) hoặc **iPad Air 2** (~2 triệu, iPadOS 15.8). Android (Redmi Pad 2 / Galaxy Tab A9+) chưa test.
- Hỏi quyền mic mỗi lần mở: do Safari — chỉnh *aA → Cài đặt trang web → Micrô → Cho phép* (iOS 15+). iOS 12 không tắt được.
- App thêm ra màn hình chính có bộ nhớ riêng → đăng nhập tài khoản quán thêm 1 lần trong app đó.
- GitHub Pages cache ~10 phút → kiểm tra số phiên bản ở màn hình chính; tải lại trang nếu chưa lên.

## 10. Việc còn mở / gợi ý tiếp theo

1. Thử Vosk gói nhẹ trên iPad Air 1 (thời gian nạp, độ chính xác) — nếu không nổi, chốt Air 1 làm màn bếp.
2. Theo dõi các từ Safari hay nghe sai ngoài quán → thêm vào `FIX` / quy tắc như `fixThapCam`, quy tắc 4→bún.
3. Xác nhận giá thật: topping, nước lọc, bát chả/bát tự chọn.
4. Test thật 2 máy cùng lúc phần khóa 1s khi máy khác bấm Xong (đã test bằng giả lập).
5. Giai đoạn 2 theo spec: báo hết món bằng giọng nói, cảnh báo đơn chờ lâu, ảnh khách, camera Hikvision, báo cáo tự gửi mỗi tối, sao lưu NAS.
6. Có thể: tách `index.html` thành nhiều file nếu tiếp tục lớn; thêm service worker để mở offline lần đầu.

## 11. Quy trình làm việc đã dùng

- Sửa `index.html` bằng script Python thay chuỗi có `assert` (đảm bảo chỉ khớp 1 chỗ), test bằng Playwright (Chromium headless) với ảnh chụp giả lập iPad 1024×768 và iPhone 390×844, rồi commit + push. Mỗi lần đổi nên tăng `APP_VER`.
- Commit message kết thúc bằng dòng `Co-Authored-By` theo hướng dẫn hệ thống.
- Chạy test: `cd dev-tests && node sync-2-ipad.test.js` (cần Playwright có sẵn trong môi trường).

## 12. Cập nhật 24/12/2026 (phiên bản 24/12 15:45)

- **Không mất chữ:** chờ im 1,2–1,5s mới chốt; nói tiếp thì cập nhật chính đơn vừa lên (`reviseLast`); thả nút thì đợi chữ cuối tối đa 3s; phiên nghe bị ngắt thì nối tiếp (`ptt.acc`).
- **Nguyên văn:** chữ hiện ra không còn bị sửa; đơn lưu `said` (câu gốc) và `miss` (cụm từ chưa hiểu, gạch chân đỏ trên thẻ).
- **Hiểu câu:** số lượng nói sau món (`postQty`), "à nhầm/à không" (OOPS), "đều/tất cả" (ALL), "riêng" (SIDE), ghi chú ngoài menu ("thêm trứng", chưa tính tiền), âm gần giống (`fixNear`). "4 + tên món" vẫn = "bún".
- **Vosk bản đầy đủ** nghe tự do; bản nhẹ khóa theo menu.
- **`thu-soniox.html`**: trang thử Soniox (stt-rt-v6), không tạo đơn. Sinh từ `dev-tests/thu-soniox.src.html` bằng `dev-tests/build-thu-soniox.py`. Khóa API do người dùng dán, chỉ lưu trong trình duyệt; bản chính thức phải để khóa ở máy chủ trung gian.
- **Soniox trong app chính** (`SX`, `SxSession`): chỉ nghe khi giữ nút; khóa ở localStorage `hn85_soniox_key` từng máy (Quản trị → Cài đặt); có khóa thì `auto` = Soniox. Nhãn `#engTag` trên nút nói; đơn lưu `eng`. Lỗi mạng → tạm dùng trình duyệt 1 phút, lỗi khóa/hết tiền → 10 phút.
- **Khóa Soniox dùng chung:** Firestore `config/soniox` `{key}`; dán 1 lần ở Quản trị → Cài đặt, máy đã đăng nhập tự nhận (`FB.saveSx`, `applyEngine`). Repo công khai → không bao giờ commit khóa. Cần tắt đăng ký tài khoản mới trong Firebase Authentication, vì rules chỉ kiểm tra `request.auth != null`.
- **Mạng yếu:** gửi 16kHz, nối sẵn (`SX.tick`, keepalive 20s), tự nối lại và gửi lại toàn bộ câu tối đa 3 lần (`SxSession`). **Vốn từ:** thêm đơn vị + đồ uống ("lon pepsi"), `fixUnit` sửa "ông pepsi" → lon.
- **Link/QR nhân viên** (Quản trị → Cài đặt → Máy nhân viên): `#nv=` chứa tài khoản riêng `nv-…@hungnhan85.app`, lưu ở `config/staff`. Mở là vào thẳng bán hàng (`useStaffLink`). "Hủy link cũ" tạo tài khoản mới và xóa tài khoản cũ. Tạo link cần Firebase đang cho phép tạo tài khoản. Test: `staff-link.test.js`.
- **Giá nói kèm** (10k–100k, cả số lẻ): `fixPrice` + luật số trần (≥15, bội số 5, sau tên món) = giá mỗi bát; hiện ngay sau tên món ("Thập cẩm 40k"), tính tiền theo giá đó. Giữ SỬA nói "sửa thành 50k" / "cá rô 45k" (`editPrice`). Test: `gia-10-100.test.js`, `gia-sau-mon.test.js`.
