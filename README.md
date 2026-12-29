
# ThoiQuen – Ứng dụng Theo dõi Thói quen (ĐT14)

Bài tập lớn học phần **Lập trình cho thiết bị di động (IN4203)**  
Khoa Công nghệ và Kỹ thuật – Trường Đại học Đồng Tháp (Năm học 2026 – 2027)

## 1. Giới thiệu đề tài
- **Mã đề tài:** ĐT14 – ThoiQuen (Theo dõi thói quen)
- **Nội dung & Quy tắc cốt lõi:** Tạo thói quen, đánh dấu hoàn thành mỗi ngày, xem chuỗi ngày liên tục (streak). Quên 1 ngày chuỗi về `0`; chỉ được đánh
dấu bù cho **hôm qua**.
- **Câu mở rộng:** Lịch nhiệt 12 tuần tự dựng bằng `View`, chạm vào từng ô để xem chi tiết ngày đó.
- **Công nghệ:** React Native (Expo), TypeScript, React Navigation, SQLite (`expo-sqlite`).

## 2. Phiên bản & Hướng dẫn cài đặt, chạy ứng dụng

### Môi trường & Phiên bản
- **Expo SDK:** `58` (`expo ~58.1.5`)
- **React Native:** `0.88.2` · **React:** `19.3.0`
- **TypeScript:** `~6.0.3`
- **Node.js:** `v24.x` (khuyến nghị Node.js LTS)
- **Thiết bị chạy thử:** Điện thoại Android/iOS cài ứng dụng **Expo Go** (cùng mạng Wi-Fi với máy tính) hoặc **Android Emulator**

### Các bước cài đặt và chạy
```bash
# 1. Lấy mã nguồn về máy
git clone https://github.com/PhucThinhDev2006/DHCNT24B-Nhom05.git
cd DHCNT24B-Nhom05

# 2. Cài đặt thư viện phụ thuộc
npm install

# 3. Kiểm tra kiểu dữ liệu TypeScript (phải đạt 0 lỗi)
npx tsc --noEmit

# 4. Khởi chạy máy chủ phát triển Expo
npx expo start
```

### Điều khiển khi chạy Expo
- Quét mã QR hiển thị trên terminal bằng ứng dụng **Expo Go** trên điện thoại thật.
- Nhấn phím `a` để mở trên **Android Emulator** (hoặc chạy `npm run android`).
- Nhấn phím `i` để mở trên **iOS Simulator** (macOS) hoặc `r` để tải lại ứng dụng (*reload*).
- Nhấn `Ctrl + C` để dừng máy chủ phát triển.

## 3. Quy trình Git của nhóm
- Không commit/push trực tiếp lên `main`.
- Mỗi bài học / tính năng làm trên nhánh riêng (`feature/...`), commit theo **Conventional Commits**, hợp nhất bằng **Pull Request** có mô tả `What /
Why / How to test`.

## 4. Bảng phân công nhiệm vụ
| STT | MSSV | Họ và tên | Nhiệm vụ chính |
| :---: | :--- | :--- | :--- |
| 1 | *0024417329* | Nguyễn Huỳnh Phúc Thịnh | *(cập nhật)* |
| 2 | *0024417316* | Nguyễn Trọng Phúc | *(cập nhật)* |
| 3 | *0024417763* | Nguyễn Diệp Phát | *(cập nhật)* |