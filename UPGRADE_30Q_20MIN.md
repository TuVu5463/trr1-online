# TRR1 Arena – nâng cấp thi đấu lên 30 câu / 20 phút

## Luật mới
- 30 câu trắc nghiệm mỗi trận.
- 6 câu ngẫu nhiên từ mỗi chương (5 chương).
- Hai người nhận cùng một bộ câu hỏi và cùng thứ tự.
- Countdown 3 giây, sau đó thi trong 20 phút.
- Giữ nguyên chấm điểm, tie-break theo thời gian, nộp sớm/quan sát, Elo và rank.
- Chế độ Thi thử độc lập vẫn là 30 câu / 30 phút.

## A. Nâng cấp Supabase đã có dữ liệu
1. Đảm bảo không có trận đang diễn ra và hàng chờ trống.
2. Mở Supabase → SQL Editor → New Query.
3. Chạy toàn bộ `supabase/05_upgrade_arena_30_questions_20_minutes.sql` đúng một lần.
4. Kiểm tra số câu mỗi chương:

```sql
SELECT chapter, COUNT(*) AS questions
FROM quiz_private.questions
GROUP BY chapter
ORDER BY chapter;
```

Ngân hàng hiện tại có 302 câu đủ điều kiện thi; số câu theo chương là 60, 80, 102, 39, 21. Mỗi chương đều có ít nhất 6 câu.

Migration giữ nguyên trận cũ có 10 câu và deadline cũ; các trận mới được tạo với 30 câu và deadline 20 phút. Không chạy lại `01_schema.sql` hoặc `02_questions.sql` trên project đang sử dụng.

## B. Cập nhật frontend
1. Thay các file trong thư mục `site` bằng các file cùng tên trong bản cập nhật.
2. **Giữ nguyên `site/config.js` đang dùng**, không ghi đè bằng file mẫu chứa placeholder.
3. Commit và push lên nhánh production đang kết nối với Vercel.

```bash
git add .
git commit -m "Upgrade online arena to 30 questions and 20 minutes"
git push
```

Vercel sẽ tự deploy. Không cần tạo project Vercel mới.

## C. Nếu cài đặt Supabase mới hoàn toàn
Dùng `supabase/01_schema.sql` và `supabase/02_questions.sql` của bản cập nhật; không cần chạy migration 05.

## D. Kiểm tra backend
Trong trận mới, xác minh mỗi chương xuất hiện đúng 6 câu, tổng 30 câu, deadline cách `starts_at` đúng 20 phút. Trận cũ có thể vẫn hiển thị 10 câu / 5 phút nếu nó được tạo trước migration.
