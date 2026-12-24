# Vườn Mai Nguyệt Ánh

Website được xây dựng bằng Next.js. Sản phẩm được lưu trong Supabase Database; ảnh do chủ vườn tải lên được lưu trong Supabase Storage. Các API ghi sản phẩm, tải/xóa ảnh và quản lý phiên đều được bảo vệ bằng phiên đăng nhập máy chủ; danh sách sản phẩm vẫn được công khai cho khách xem.

## Chạy thử trên máy

1. Cài Node.js 20.9 trở lên.
2. Sao chép `.env.example` thành `.env.local`.
3. Tạo dự án Supabase và điền `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` vào `.env.local`.
4. Đặt `ADMIN_PIN` thành một mật khẩu riêng ít nhất 12 ký tự. Không dùng số điện thoại hay mật khẩu dễ đoán.
5. Tạo `ADMIN_SESSION_SECRET` bằng lệnh:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

6. Trong Supabase, mở **SQL Editor**, chạy toàn bộ nội dung `supabase/setup.sql`.
7. Nạp danh mục và ảnh cũ lên Supabase:

   ```powershell
   npm run db:seed:supabase
   ```

8. Cài dependencies nếu chưa có và chạy website:

   ```powershell
   npm install
   npm run dev
   ```

Mở `http://localhost:3000`. Trang quản trị ở `/admin`. Phiên đăng nhập hết hạn sau 8 giờ; đăng xuất sẽ xóa cookie phiên.

## Triển khai lên internet bằng Vercel

1. Đưa thư mục dự án lên một repository GitHub riêng tư. Không đưa `.env.local` hay khóa bí mật lên GitHub.
2. Trong Vercel, chọn **Add New → Project**, kết nối repository và triển khai ứng dụng Next.js.
3. Trong **Project Settings → Environment Variables**, thêm các biến sau cho Production (và Preview nếu cần):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PIN`
   - `ADMIN_SESSION_SECRET`
4. Dùng URL dự án Supabase và khóa `service_role` (Legacy API keys) trong phần cài đặt API của Supabase. Khóa này chỉ được thêm ở Vercel server environment, không đặt tên biến `NEXT_PUBLIC_*`, không gửi hoặc lưu trong mã phía trình duyệt.
5. Chạy `supabase/setup.sql` trong SQL Editor của dự án Supabase.
6. Chạy `npm run db:seed:supabase` một lần trên máy đã cấu hình `.env.local` để chuyển 12 sản phẩm mặc định và ảnh trong `public/uploads` lên Supabase.
7. Redeploy ở Vercel sau khi thêm biến môi trường. Kiểm tra trang chủ, `/admin`, thêm sản phẩm và tải ảnh lên.
8. Có thể thêm tên miền riêng trong phần **Settings → Domains** của Vercel.

Không bật public access cho bảng `site_data`; chỉ bucket ảnh là public để khách có thể xem ảnh sản phẩm. Đặt mật khẩu quản trị mạnh, bật xác thực hai lớp cho tài khoản Supabase/GitHub/Vercel, và không chia sẻ service-role key. Giới hạn đăng nhập đơn giản trong ứng dụng không thay thế được rate limit ở tường lửa/hosting; khi công khai, nên bật giới hạn request cho `/api/admin/login` trong Vercel Firewall.

## Lệnh kiểm tra

```powershell
npm run lint
npm run build
```
