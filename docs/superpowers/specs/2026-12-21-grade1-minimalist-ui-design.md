# Thiết Kế Giao Diện Tối Giản Cho Trẻ 7 Tuổi (Riêng Lớp 1)

## 1. Mục tiêu & Đối tượng
- **Đối tượng:** Trẻ 6–7 tuổi (Lớp 1) tự thao tác bằng chuột hoặc chạm trên iPad/máy tính bảng.
- **Mục tiêu:** Mọi màn hình của Lớp 1 đều tối giản, dịu mắt, chữ to rõ, mỗi bước chỉ có **1 hành động chính nổi bật**, bé nhìn vào là biết bấm đâu mà không cần người lớn hướng dẫn từng nút.
- **Phạm vi:** Áp dụng **riêng cho Lớp 1** (`grade === 1`). Toàn bộ giao diện **Lớp 3** giữ nguyên 100%, không thay đổi.

## 2. Phương án đã chọn
- **Giữ nguyên 100% bảng màu vũ trụ hiện tại** (`mm-cosmic-canvas`, `mm-surface-card`, hệ token `--mm-*` đang có) — **không đổi màu sắc**, không chuyển nền sáng.
- **Tối giản hoàn toàn bố cục, mật độ chữ và thao tác riêng cho Lớp 1** (`grade === 1`) để bé 7 tuổi dễ nhìn, dễ hiểu và tự bấm được.

## 3. Thiết kế 3 màn hình cốt lõi (Lớp 1)

### A. Màn hình Chọn Chặng (`InMonthGradeHub.tsx` khi `activeGrade === 1`)
- Giữ nguyên nền vũ trụ & màu sắc hiện tại.
- Thanh trên cùng gọn nhẹ: bộ chuyển **`Lớp 1` | `Lớp 3`** to rõ, bỏ nhãn kỹ thuật dài dòng.
- **1 thẻ hành động chính ở đầu:** *"Học tiếp: Chặng X · Ngày Y"* + 1 nút to **"Bắt đầu học →"**.
- **Lưới 10 Chặng (2 cột lớn):** Mỗi thẻ chỉ hiển thị số Chặng + icon, tên ngắn gọn, thanh tiến độ đơn giản (`X / 20 ngày`) và trạng thái rõ ràng. Ẩn toàn bộ danh sách bullet dài và bộ lọc học kỳ rườm rà.

### B. Màn hình Lịch 20 Ngày (`InMonthCalendarHub.tsx` khi `grade === 1`)
- Giữ nguyên nền vũ trụ & màu sắc hiện tại.
- Thanh trên cùng gọn, nút **`← Chọn Chặng`** to rõ.
- **1 nút chính to nổi bật nhất:** **"Bắt đầu Ngày X →"** + nút phụ **"Thi Chặng X"** gọn gàng. Bỏ thẻ thống kê đồng hồ tròn/phần trăm rườm rà.
- **4 tab Tuần ngắn gọn + Lưới 20 ô Ngày to dễ bấm (`min-h-[76px]`):** Số ngày cỡ lớn + icon trực quan (`✓` đã xong, `⭐` đang học, `📝` kiểm tra 15p, `🏆` thi chặng), bỏ bớt chữ mô tả dài bên trong từng ô.

### C. Màn hình Làm Bài Tập (`InMonthDailyRunner.tsx` khi `grade === 1`)
- Giữ nguyên nền vũ trụ, bảng màu hiện tại và `InMonthVisualModels` nguyên bản (không đổi màu).
- Thanh trên cùng siêu gọn: nút **`← Quay lại`** to rõ, thanh tiến độ đơn giản (`Câu 1 / 11`), nút bảng nháp gọn. Bỏ đồng hồ đếm giây và các badge phụ gây xao nhãng.
- **Đề bài chữ to rõ (`text-lg sm:text-xl font-extrabold`)**, khoảng thở rộng.
- **Trả lời bằng 4 nút lớn (`2×2`, cao tối thiểu `68px`, chữ to đậm):** Bé 7 tuổi bấm/chạm trực tiếp vào 1 trong 4 đáp án (`currentQ.options`) thay vì phải gõ bàn phím máy tính; phản hồi tức thì khi đúng (xanh lá + pháo hoa + nút **"Câu tiếp theo →"** to rõ) hoặc sai (rung nhẹ + hiện gợi ý sau khi thử sai).

## 4. Nguyên tắc không phá vỡ
- Không sửa dữ liệu bài học/câu hỏi hay logic chấm điểm/lưu tiến độ (`localStorage` / IndexedDB).
- Không sửa bất kỳ giao diện nào của Lớp 3.
- Tất cả 47 bài test hiện có (`npm run test`) và `npm run lint` + `npm run build` đều phải pass 100%, sau đó kiểm chứng trực tiếp trên trình duyệt tại `http://localhost:3000`.
