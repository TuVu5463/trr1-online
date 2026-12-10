> **Bản V2.2:** Luật thi đấu online đã nâng lên 30 câu / 20 phút. Nếu đã có Supabase từ V2, chạy migration `supabase/05_upgrade_arena_30_questions_20_minutes.sql` một lần; không chạy lại SQL khởi tạo.

# TRR1 Online — triển khai miễn phí với Supabase + Vercel

Bản MVP dùng ngân hàng câu hỏi của `TRR1_Quiz.html` đã làm từ PDF của bạn. Không cần Node.js, npm, Docker, VPS hoặc WebSocket server riêng. Vercel phục vụ website tĩnh; Supabase Auth và PostgreSQL thực hiện backend. Các lệnh bên dưới dành cho Windows / VS Code.

## 1. Cấu trúc

```text
trr1-online/
├── site/                    # THƯ MỤC DUY NHẤT ĐƯỢC HOST
│   ├── index.html           # Trang chủ, đăng nhập và đấu trường
│   ├── practice.html        # Ôn tập 308 câu và thi thử 30 câu/30 phút
│   ├── arena.js             # Giao diện, auth, RPC, polling 2,5 giây
│   ├── arena.css
│   ├── style.css
│   ├── config.js            # Project URL + publishable key
│   ├── questions.json       # 302 câu hợp lệ, hình ảnh, không có trường correct
│   └── vercel.json
├── supabase/
│   ├── 01_schema.sql        # Tạo bảng, RLS, RPC, ghép trận, chấm điểm, Elo
│   └── 02_questions.sql     # Nhập khóa đáp án (không host file này)
├── tests/
│   ├── 03_smoke_test.sql    # Kiểm thử DB tùy chọn, rollback
│   └── ui_mock.py           # Kiểm thử giao diện với RPC giả lập
├── .gitignore
└── README.md
```

## 2. Tạo Supabase Free

1. Vào https://supabase.com/dashboard → đăng nhập hoặc đăng ký.
2. Chọn New project; tạo organization Free nếu cần. Đặt tên `trr1-online`.
3. Tạo mật khẩu database mạnh và lưu riêng. Chọn region gần Việt Nam nếu có (ví dụ Singapore). Chọn Free, tạo project.
4. Chờ dashboard hiện trạng thái sẵn sàng. Mở **SQL Editor → New query**.
5. Trong VS Code, mở `supabase/01_schema.sql`, Ctrl+A, Ctrl+C. Dán vào SQL Editor và Run. Kết quả không có lỗi. File đã có transaction; nếu lỗi, không chạy seed vội, kiểm tra thông báo.
6. Tạo query khác, dán toàn bộ `supabase/02_questions.sql` và Run.
7. Tạo query thứ ba, chạy kiểm tra:

```sql
select chapter, count(*) as questions
from quiz_private.questions
group by chapter order by chapter;
```

Kết quả mong đợi: 60, 80, 102, 39, 21 (tổng 302). Đây là câu đủ điều kiện thi đấu; phần luyện tập vẫn chứa cả 308 câu. Nếu số liệu khác, không mở tìm trận trước khi sửa.

## 3. Authentication

Vào Authentication → Sign In / Providers (tên menu có thể thay đổi) → Email. Bật Email provider. Đặt mật khẩu tối thiểu phù hợp (website kiểm tra tối thiểu 6 ký tự; nên dùng ít nhất 8–12 ký tự).

- **Test kín:** nên tạo 2 tài khoản bằng Authentication → Users → Add user → Create user, bật Auto Confirm User nếu có. Dùng hai email thuộc quyền quản lý của bạn, đặt mật khẩu khác nhau. Có thể giữ Confirm email bật. Tạo user từ dashboard không phụ thuộc việc gửi email xác nhận qua SMTP mặc định.
- **Cho sinh viên tự đăng ký:** bật signups. Nên bật Confirm email và cấu hình SMTP của riêng bạn; SMTP mặc định Supabase có giới hạn rất thấp và có thể chỉ gửi cho thành viên organization. Nếu chỉ test nhóm nhỏ, có thể tạm tắt Confirm email để đăng ký không cần email xác nhận; khi đó email không được xác minh, dễ bị tạo tài khoản giả. Không dùng cách này cho xếp hạng công khai nghiêm túc.
- Authentication → URL Configuration: Site URL ban đầu `http://localhost:8000`; thêm `http://localhost:8000/**` trong Redirect URLs. Sau khi deploy cập nhật sang URL Vercel thực tế; thêm redirect URL Vercel chính xác. Không thêm wildcard tùy tiện cho tất cả domain.
- Người chơi đăng nhập bằng email/password và đặt tên hiển thị sau lần đăng nhập đầu tiên. Email không xuất hiện trên leaderboard. Elo ban đầu 1000. Không có chức năng quên mật khẩu trên UI MVP; quản trị viên có thể hỗ trợ qua Auth dashboard.

## 4. Cấu hình frontend

Trong dashboard Supabase, bấm Connect hoặc Settings → API Keys để sao chép Project URL (`https://...supabase.co`) và Publishable key (`sb_publishable_...`; legacy anon key cũng được).

Mở `site/config.js`, thay đúng hai placeholder:

```js
window.QUIZ_CONFIG = {
  url: 'https://PROJECT_REF.supabase.co',
  key: 'sb_publishable_YOUR_REAL_KEY'
};
```

Publishable/anon key là khóa công khai dành cho frontend. Tuyệt đối không dùng secret key `sb_secret_...`, `service_role` key, access token quản trị hoặc mật khẩu database. Các bảng ở schema riêng, bật RLS; client chỉ được gọi RPC đã cấp quyền cho người dùng authenticated.

## 5. Chạy trên Windows / VS Code

Giải nén ZIP. VS Code → File → Open Folder → chọn `trr1-online`. Terminal → New Terminal. Kiểm tra Python:

```powershell
py --version
```

Sau đó:

```powershell
cd site
py -m http.server 8000
```

Nếu `py` không có, thử `python -m http.server 8000`. Nếu port bận, đổi 8001 và sửa Redirect URLs. Mở http://localhost:8000 bằng Chrome. Không chạy online bằng cách double-click index.html vì fetch JSON và Auth cần HTTP(S). Bấm Ctrl+C để dừng server. Có thể dùng VS Code Live Server thay thế nếu cấu hình đúng root `site` và URL/port tương ứng.

Kiểm thử 2 tài khoản bằng Chrome thường và Edge hoặc cửa sổ ẩn danh; không dùng hai tab cùng profile trình duyệt vì cùng phiên đăng nhập. Nếu dùng điện thoại cùng Wi-Fi khi local, có thể dùng địa chỉ IP LAN của máy tính + port 8000 (mở firewall riêng nếu cần); triển khai Vercel sẽ dễ hơn.

## 6. Deploy Vercel qua GitHub (khuyến nghị)

1. Vào https://github.com/new → tạo repo cá nhân, khuyến nghị Private vì thư mục SQL chứa khóa đáp án. Không tạo README sẵn nếu dùng git push theo hướng dẫn dưới. Bạn có thể dùng GitHub Desktop hoặc VS Code Source Control để upload, hoặc GitHub CLI không bắt buộc.
2. Trong terminal ở thư mục `trr1-online` (không phải `site`), nếu đã cài Git:

```powershell
git init
git add .
git commit -m "TRR1 online multiplayer MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trr1-online.git
git push -u origin main
```

Thay `YOUR_USERNAME`; nếu chưa có Git, tải từ https://git-scm.com/download/win. Nếu Git yêu cầu name/email, đặt `git config --global user.name "Ten cua ban"` và `git config --global user.email "email cua ban"`, rồi commit lại. Đăng nhập GitHub theo lời nhắc.

3. Vào https://vercel.com → đăng nhập với GitHub → chọn tài khoản Hobby (cá nhân, phi thương mại).
4. Dashboard → Add New… → Project → Import repository `trr1-online`. Nếu repo riêng chưa hiện, cấp quyền cho Vercel GitHub App với repo đó.
5. **Root Directory = `site`** (bắt buộc; không host thư mục SQL). Framework Preset = Other; không cần Install Command hoặc Build Command; nếu cần override Output Directory, nhập `.`. Không cần Environment Variables vì config.js chứa khóa public.
6. Bấm Deploy. Khi thành công Vercel cấp địa chỉ dạng `https://TEN-DU-AN.vercel.app`. Đây là địa chỉ do tài khoản của bạn tạo, không phải URL cố định trong README.
7. Quay lại Supabase → Authentication → URL Configuration → Site URL = URL production vừa nhận; thêm URL đó và URL local vào Redirect URLs. Thử đăng nhập lại.
8. Từ nay mỗi khi `git add .`, `git commit -m "..."`, `git push`, Vercel tự build/deploy bản mới. Nếu sửa ngân hàng đáp án, cập nhật SQL và frontend đồng bộ, không làm trong lúc có trận active.

**Phương án không cần GitHub:** nếu Vercel Drop khả dụng với tài khoản, upload riêng thư mục `site` đã điền config.js (không upload thư mục gốc). Hoặc cài Node.js rồi mở terminal ngay `site`, chạy `npx vercel@latest` và `npx vercel@latest --prod`, đăng nhập theo yêu cầu; chọn Other, không cần build. Cách GitHub thuận tiện hơn cho cập nhật.

## 7. Checklist kiểm thử sau deploy

- [ ] Mở site trên 2 thiết bị bằng 2 tài khoản khác nhau; cả hai vào Tìm trận.
- [ ] Cùng 30 câu, cùng thứ tự, chính xác 6 câu mỗi chương, countdown 3 giây rồi 20 phút.
- [ ] Đang thi không hiện đúng/sai, không hiện điểm hay Elo mới. Chọn / đổi đáp án, chuyển câu, đánh dấu.
- [ ] A nộp sớm → khóa lựa chọn, xem số câu và ô câu đã trả lời của B, không hiện khóa đáp án. B vẫn làm được.
- [ ] B nộp → hiện điểm, thời gian, đáp án từng câu của hai người, kết quả và Elo.
- [ ] A, B cùng số câu đúng → người nộp nhanh hơn thắng; nếu cả thời gian ms bằng nhau thì hòa.
- [ ] Test hết 20 phút khi một hoặc cả hai chưa nộp; đáp án server đã nhận được chấm.
- [ ] Refresh một thiết bị giữa trận; câu trả lời vẫn lưu; kiểm tra vị trí khôi phục.
- [ ] Tắt mạng một thiết bị >30 giây trong khi thiết bị kia vẫn online: server xử thua người mất kết nối. Hai người cùng mất kết nối, trước deadline khi được phát hiện thì hủy không đổi Elo.
- [ ] Tìm trận mới; Elo và lịch sử đã cập nhật. Test thoát trận có xác nhận.
- [ ] Ôn tập 308 câu vẫn dùng được không đăng nhập; thi thử 30 câu/30 phút, mỗi chương 6 câu.

### Kiểm thử SQL tùy chọn

Tạo một Supabase TEST project riêng, chạy 01 và 02. Tạo hai user test đã xác nhận; lấy UUID ở Authentication → Users. Trong `tests/03_smoke_test.sql`, thay UUID a và b, chạy cả file trong SQL Editor. Script kiểm tra quyền truy cập, queue, cùng đề, 6/chương, không lộ đáp án qua RPC, khóa bài sau nộp, tie-break, Elo chỉ cập nhật một lần và hết giờ. Script rollback; nếu lỗi giữa transaction, chạy `rollback;` trước lần thử tiếp theo. Không chạy khi có người chơi thật. Môi trường tạo mã nguồn không có PostgreSQL/Supabase thật; file này chưa được chạy tại đây.

### Kiểm thử giao diện đã thực hiện

`node --check site/arena.js` và `python tests/ui_mock.py` đã chạy thành công trong môi trường tạo mã nguồn, mô phỏng auth/RPC. Luồng sảnh → hàng chờ → thi → chọn đáp án → nộp → quan sát → kết quả → sảnh và feedback ôn tập hoạt động. Đây **không phải** kiểm thử kết nối hai máy thật hoặc SQL. Nếu muốn chạy test UI trên Windows: `py -m pip install playwright`, `py -m playwright install chromium`, `py tests/ui_mock.py`.

## 8. Luật và thiết kế backend

- 302 câu đủ điều kiện thi, 6 câu ngẫu nhiên mỗi chương (30 câu/trận). Tập câu hỏi giống nhau do PostgreSQL chọn một lần cho mỗi trận. Giữ câu có hai đáp án tương đương theo khóa đã trích từ PDF; loại 6 câu dữ liệu lỗi/thiếu.
- Ghép hai user đầu hàng đợi theo thời điểm vào; không phân Elo lúc MVP (đảm bảo ít người vẫn ghép được). Một user có tối đa một active match, một vị trí queue. Chỉ user tham gia mới nhận dữ liệu trận qua RPC.
- Server dùng clock_timestamp() sau khi khóa giao dịch; deadline = starts_at + 1.200 giây; thời gian nộp tính theo server, mili giây. Một câu đúng +1, sai/bỏ trống +0. Hết giờ tính thời gian 1200000ms. Người có điểm cao hơn thắng, hòa điểm thì so thời gian, hòa cả hai thì draw. Độ trễ mạng có thể ảnh hưởng tới tie-break.
- Server ghi mỗi đáp án ngay lúc nhận, khóa sau nộp, Elo K=32; công thức 1/(1+10^((R_B-R_A)/400)), thắng=1 thua=0 hòa=0. Thay đổi Elo đối thủ là đối dấu để tổng không đổi. Xử lý trong một transaction và chỉ settle nếu status active.
- Poll 2,5 giây + cập nhật đồng hồ local 250ms. Trong 20 phút có thể phát sinh tối đa khoảng 480 lần polling mỗi người nếu ở trận liên tục. Đóng tab, refresh, mất mạng: dữ liệu lưu server; khôi phục bằng auth session. Nếu mất heartbeat >30 giây và đối phương vẫn online thì xử thua; đồng hồ vẫn chạy. Nếu cả hai chưa nộp và mất heartbeat >30 giây, được phát hiện trước deadline, hủy không đổi Elo. Nếu không có request nào, việc settle được thực hiện ở request tiếp theo; không có worker nền. Nếu cả hai rời đi và lần kiểm tra tiếp theo đã quá deadline, timeout được ưu tiên.
- Người nộp bài sớm quan sát số câu và vị trí đã trả lời của đối thủ; không xem lựa chọn/đáp án của đối phương cho đến khi trận kết thúc. Khi hoàn thành, có thể xem lại từng câu và lựa chọn cả hai.
- Leaderboard top 100, history 30 trận, thắng/thua/hòa, chuỗi thắng, tỷ lệ đúng theo chương từ trận hoàn thành/timeout.
- Chỉ `public.quiz_action` được gọi từ authenticated; bảng nằm trong `quiz_private`; RLS + revoke. Hàm dùng security definer với search_path rỗng và truy vấn bảng đủ schema. Global advisory transaction lock đơn giản, thích hợp nhóm sinh viên nhỏ, không tối ưu khi nhiều nghìn người chơi.

## 9. Hạn chế và bảo mật cần biết

1. Vì ôn tập công khai dùng ngân hàng đề cố định, người chơi có thể tìm đáp án trong `practice.html` / PDF hoặc dùng thiết bị khác. **Không thể coi Elo là kết quả chống gian lận tuyệt đối**. `questions.json` không chứa trường đáp án/marks/note, và RPC không trả khóa trước khi trận kết thúc; nhưng đề và đáp án ở chế độ ôn tập vẫn truy cập được. Muốn thi nghiêm túc, cần kho câu hỏi thi đấu riêng không public, ngân hàng lớn, biện pháp chống thông đồng, giới hạn tạo tài khoản và rà soát nội dung.
2. Giữ nguyên dữ liệu, hình ảnh và chất lượng trích xuất bản cũ; không tái xác minh 308 đáp án trong bản nâng cấp. PDF gốc thiếu câu 13, 14, 160, 161; 6 câu không được chấm vẫn xuất hiện khi luyện tập. Không sửa lỗi ảnh/nội dung vốn có ở nguồn.
3. Vercel Hobby dùng cá nhân phi thương mại và có quota. Supabase Free có giới hạn DB, egress, Auth; có thể pause khi ít hoạt động khoảng 7 ngày. Không bật gói tính phí nếu bạn không muốn trả tiền. Polling có thể tạo khoảng 480 lần đọc trạng thái/người/trận 20 phút, chưa kể chọn đáp án. Website tải ngân hàng hình khoảng 2,5 MB lần đầu vào đấu trường. Khi nhiều người, theo dõi Usage, cân nhắc Supabase Realtime + worker và rate limit.
4. Auth dùng thư viện JS CDN; cần Internet và CDN truy cập được. Nếu CDN lỗi, ôn tập vẫn chạy; có thể self-host thư viện đã pin version khi triển khai lâu dài. Chưa có CAPTCHA, MFA người chơi, quản trị viên chuyên dụng, khôi phục mật khẩu UI hoặc chống smurf. Có thể bật CAPTCHA trong Auth sau khi tích hợp frontend tương ứng. Tên hiển thị không bắt buộc duy nhất.
5. Không deploy SQL/README/tests dưới public root. Không ghi secret vào config. Không bật quyền trực tiếp cho các bảng để sửa lỗi RPC. Backup DB trước khi sửa schema trên project đã có người chơi.

## 10. Lỗi thường gặp

| Lỗi | Kiểm tra |
|---|---|
| Chưa cấu hình đấu trường | `site/config.js`, đúng Project URL + publishable key, đã reload site |
| Không tải được thư viện Supabase | Internet / CDN, tắt extension chặn CDN hoặc self-host SDK |
| Invalid API key | Lấy đúng key của project, không dùng secret |
| Could not find the function public.quiz_action | Chạy 01_schema.sql, đúng project, SQL editor không báo lỗi; `notify pgrst, 'reload schema';` |
| Ngân hàng chưa được nạp đủ | Chạy 02_questions.sql và kiểm tra 302 câu |
| Email not confirmed | Tạo tài khoản đã xác nhận từ Auth dashboard hoặc cấu hình SMTP và redirect |
| Cứ vào hàng chờ | Cần 2 tài khoản khác nhau, cùng Supabase project, không cùng browser session; cả hai giữ tab online |
| 404 trên Vercel | Root Directory `site`, Framework Other, Output Directory `.`; index.html ở root đã deploy |
| Đổi config mà chưa thấy | Commit + push, kiểm tra deployment mới và hard reload Ctrl+F5 |
| Supabase paused | Resume project trong dashboard |

Tài liệu chính thức: https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/limits ; https://supabase.com/pricing ; https://supabase.com/docs/guides/database/functions ; https://supabase.com/docs/guides/getting-started/api-keys ; https://supabase.com/docs/guides/auth/passwords .


## 11. Nâng cấp luật thi đấu lên 30 câu / 20 phút (database đã cài từ V2)

Nếu bạn đã cài Supabase theo V2, **không chạy lại** `01_schema.sql` hoặc `02_questions.sql`. Khi không có trận đang diễn ra và hàng chờ đã trống:

1. Mở Supabase → SQL Editor → New Query.
2. Chạy toàn bộ `supabase/05_upgrade_arena_30_questions_20_minutes.sql` đúng một lần.
3. Migration giữ các trận cũ 10 câu trong lịch sử; các trận mới sẽ có 30 câu, 6 câu mỗi chương, 20 phút.
4. Cập nhật frontend bằng cách thay các file trong `site` (giữ nguyên `site/config.js` đang chứa Project URL và Publishable Key).
5. Commit và push để Vercel tự deploy.

Kiểm thử: `tests/03_smoke_test.sql` đã được cập nhật để xác minh mỗi chương có đúng 6 câu và backend tạo 30 câu. `tests/ui_mock.py` mô phỏng giao diện 30 câu / 20 phút, không thay thế kiểm thử trên Supabase thật.
