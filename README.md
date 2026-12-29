<div align="center">

# 🌱 ThoiQuen — Ứng dụng Theo dõi Thói quen

**Bài tập lớn Học phần: Lập trình cho thiết bị di động (`IN4203`)**  
Khoa Công nghệ và Kỹ thuật · Trường Đại học Đồng Tháp · Năm học 2026 – 2027  
Giảng viên hướng dẫn: **ThS. Nguyễn Tuấn Kiệt**

<p>
  <img src="https://img.shields.io/badge/IN4203-Mobile%20Development-1B365D?style=for-the-badge" alt="IN4203" />
  <img src="https://img.shields.io/badge/%C4%90%E1%BB%81%20t%C3%A0i-%C4%90T14%20ThoiQuen-16A34A?style=for-the-badge" alt="DT14" />
  <img src="https://img.shields.io/badge/L%E1%BB%9Bp-DHCNT24B%20%C2%B7%20Nh%C3%B3m%2005-2563EB?style=for-the-badge" alt="Class Group" />
</p>

<p>
  <img src="https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo SDK 58" />
  <img src="https://img.shields.io/badge/React%20Native-0.88.2-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Storage-SQLite%20Offline--First-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite" />
</p>

[Giới thiệu](#-1-giới-thiệu-đề-tài--quy-tắc-nghiệp-vụ) ·
[Ảnh màn hình](#-2-ảnh-chụp-màn-hình-screenshots) ·
[Công nghệ & Kiến trúc](#-3-công-nghệ--kiến-trúc-dự-án) ·
[Cài đặt & Chạy](#-4-cài-đặt--chạy-ứng-dụng) ·
[Dữ liệu mẫu](#-5-tài-khoản--dữ-liệu-mẫu) ·
[Quy trình Git](#-6-quy-trình-làm-việc-nhóm--lộ-trình) ·
[Phân công](#-7-bảng-phân-công-nhiệm-vụ)

</div>

---

## 🎯 1. Giới thiệu đề tài & Quy tắc nghiệp vụ

**ThoiQuen (`ĐT14`)** là ứng dụng di động *offline-first* giúp sinh viên và người đi làm xây dựng kỷ luật cá nhân: tạo thói quen, đánh dấu hoàn thành nhanh mỗi ngày (< 5 giây), theo dõi chuỗi ngày liên tục (*streak*) và trực quan hoá lịch sử rèn luyện 12 tuần.

### Quy tắc nghiệp vụ bắt buộc
| Mã | Quy tắc | Cách hệ thống xử lý |
| :---: | :--- | :--- |
| **QT01** | Chuẩn ngày địa phương & chống trùng | Chuẩn hoá ngày theo giờ địa phương `YYYY-MM-DD` (tránh lệch `UTC+7`); ràng buộc `UNIQUE(habit_id, date_key)`. |
| **QT02** | **Quên 1 ngày thì chuỗi về `0`** | Tính động `currentStreak` và `longestStreak` từ bảng `habit_completions` (*Single Source of Truth*), không lưu cứng biến đếm. |
| **QT03** | **Chỉ được đánh dấu bù cho hôm qua** | Chỉ cho phép check-in khi `diffDays === 0` (hôm nay) hoặc `diffDays === 1` (hôm qua). Chặn ngày cũ hơn (`>= 2`) và ngày tương lai kèm thông báo Toast rõ ràng. |
| **QT04** | Không đánh dấu trước ngày tạo | Chặn đánh dấu cho ngày nhỏ hơn `created_date_key` của thói quen. |
| **QT05** | Toàn vẹn dữ liệu & xác nhận xoá | Validate biểu mẫu ngay dưới từng ô nhập; mọi thao tác xoá/huỷ đều hỏi lại bằng `ConfirmModal`. |

### ⭐ Chức năng mở rộng (Câu mở rộng ĐT14)
> **Lịch nhiệt 12 tuần tự dựng bằng `View`**, chạm vào bất kỳ ô nào trong 84 ô (`12 tuần × 7 ngày`) để xem chi tiết ngày đó (`DayDetailScreen`), hỗ trợ thang màu 5 mức cường độ (`Level 0..4`), tự co giãn theo `useWindowDimensions()` và lọc theo tất cả hoặc từng thói quen.

---

## 📱 2. Ảnh chụp màn hình (Screenshots)

> *Đang phát triển theo lộ trình 10 bài học — ảnh chụp thực tế của 6 màn hình sẽ được bổ sung tại `docs/screenshots/` trước khi phát hành `v1.0`.*

| 01 · Hôm nay (`TodayScreen`) | 02 · Thống kê & Heatmap (`StatsScreen`) | 03 · Chi tiết thói quen (`HabitDetailScreen`) |
| :---: | :---: | :---: |
| *(Sẽ cập nhật `01-today.png`)* | *(Sẽ cập nhật `02-stats.png`)* | *(Sẽ cập nhật `03-habit-detail.png`)* |

| 04 · Tạo/Sửa (`HabitFormScreen`) | 05 · Chi tiết ngày (`DayDetailScreen`) | 06 · Cài đặt (`SettingsScreen`) |
| :---: | :---: | :---: |
| *(Sẽ cập nhật `04-habit-form.png`)* | *(Sẽ cập nhật `05-day-detail.png`)* | *(Sẽ cập nhật `06-settings.png`)* |

---

## 🛠️ 3. Công nghệ & Kiến trúc dự án

### Phiên bản công nghệ
| Thành phần | Phiên bản / Thư viện | Vai trò |
| :--- | :--- | :--- |
| **Expo SDK** | `58` (`expo ~58.1.5`) | Môi trường phát triển & chạy thử trên **Expo Go** |
| **React Native / React** | `0.88.2` / `19.3.0` | Dựng giao diện gốc đa nền tảng Android & iOS |
| **TypeScript** | `~6.0.3` (`strict: true`) | Kiểm tra kiểu dữ liệu chặt chẽ, giảm lỗi runtime |
| **Điều hướng & State** | React Navigation (Tab + Stack) + Context API | Điều hướng 6 màn hình, truyền tham số & đồng bộ dữ liệu |
| **Lưu trữ cục bộ** | SQLite (`expo-sqlite`) · `thoiquen.db` | Lưu 4 bảng chuẩn hoá 3NF (`categories`, `habits`, `habit_completions`, `app_settings`) |

### Cấu trúc thư mục mã nguồn
```text
DHCNT24B-Nhom05/
├── README.md                    # Tài liệu giới thiệu & hướng dẫn dự án
├── .gitignore                   # Quy tắc bỏ qua file rác và tài liệu cục bộ
└── TapTrung/                    # Thư mục mã nguồn ứng dụng Expo
    ├── App.tsx                  # Điểm khởi chạy ứng dụng
    ├── app.json                 # Cấu hình Expo (ThoiQuen)
    ├── package.json             # Phụ thuộc & scripts
    ├── tsconfig.json            # Cấu hình TypeScript (strict)
    ├── assets/                  # Icon & hình ảnh ứng dụng
    └── src/
        ├── screens/             # 6 màn hình chính (Today, Stats, Settings, HabitDetail, HabitForm, DayDetail)
        ├── components/          # UI tái sử dụng (HabitCard, ProgressBar, Heatmap12Weeks, ConfirmModal...)
        ├── navigation/          # RootStackNavigator, MainTabs & kiểu tham số route
        ├── context/             # HabitContext, ToastContext
        ├── services/            # database.ts (SQLite 4 bảng), habitRepository.ts, demoSeeder.ts
        ├── types/               # Domain models TypeScript (habit.ts)
        ├── utils/               # dateUtils.ts, habitRules.ts, heatmapUtils.ts
        ├── theme/               # Tệp design tokens dùng chung toàn app (theme.ts)
        └── data/                # Danh mục mặc định & dữ liệu mẫu
```

---

## 🚀 4. Cài đặt & Chạy ứng dụng

### Yêu cầu môi trường
- **Node.js** phiên bản LTS (`v20+` / `v24.x`) và `npm`.
- Điện thoại Android/iOS cài sẵn ứng dụng **Expo Go** *(chung mạng Wi-Fi với máy tính)* hoặc **Android Emulator**.

### Các lệnh cài đặt và khởi chạy
```bash
# 1. Clone kho mã nguồn về máy và đi vào thư mục ứng dụng
git clone https://github.com/PhucThinhDev2006/DHCNT24B-Nhom05.git
cd DHCNT24B-Nhom05/TapTrung

# 2. Cài đặt toàn bộ thư viện phụ thuộc
npm install

# 3. Kiểm tra lỗi TypeScript (bắt buộc đạt 0 lỗi)
npx tsc --noEmit

# 4. Khởi chạy máy chủ phát triển Expo
npx expo start
```

### Phím tắt điều khiển nhanh
- Quét mã **QR** trên terminal bằng **Expo Go** để chạy trực tiếp trên điện thoại thật.
- Nhấn `a` để mở **Android Emulator** · `i` để mở **iOS Simulator** (macOS) · `r` để tải lại ứng dụng · `Ctrl + C` để dừng.

---

## 🧪 5. Tài khoản & Dữ liệu mẫu

- **Tài khoản đăng nhập:** Không yêu cầu. Ứng dụng hoạt động **100% cục bộ (Offline-First)**, bảo vệ quyền riêng tư và vẫn chạy đầy đủ khi tắt mạng.
- **Dữ liệu mẫu phục vụ Demo / Chấm bài:** Tại tab **Cài đặt (`SettingsScreen`)**, bấm nút **"Nạp dữ liệu mẫu 12 tuần"** để tự động tạo sẵn **5 thói quen** thuộc các danh mục khác nhau kèm **84 ngày lịch sử thực tế** (gồm cả thói quen có chuỗi dài, thói quen bị đứt chuỗi về `0` và ngày hôm qua có thể kiểm thử đánh dấu bù).

---

## 🌿 6. Quy trình làm việc nhóm & Lộ trình

### Kỷ luật Git & GitHub
- **Bảo vệ nhánh `main`:** Bật GitHub Ruleset — cấm push trực tiếp, cấm force push, cấm xoá nhánh `main`.
- **Làm việc theo nhánh tính năng:** Mỗi bài học tách 1 nhánh riêng từ `main` (`feature/lessonXX-...`).
- **Commit chuẩn Conventional Commits:** `feat(scope): ...`, `fix(scope): ...`, `refactor(scope): ...`, `docs(scope): ...`, `test(scope): ...`, `chore(scope): ...`.
- **Pull Request chuẩn:** Rebase sạch lên `origin/main` trước khi mở PR; mô tả đủ 3 phần `What / Why / How to test`; review trước khi Merge; gắn tag `v1.0` cho bản nộp cuối.

### Tiến độ các cột mốc
- [x] **Giai đoạn 0:** Khởi tạo kho GitHub Public, `.gitignore`, bảo vệ nhánh `main`
- [x] **Nhánh 1 (`feature/lesson01-expo-setup`):** Khởi tạo Expo TypeScript, cấu trúc `src/`, Domain Types
- [ ] **Nhánh 2 (`feature/lesson02-core-ui`):** `theme.ts`, dữ liệu mẫu, `HabitCard`, state cơ bản
- [ ] **Nhánh 3 (`feature/lesson03-flexbox-layout`):** Bố cục Flexbox responsive, `DateStrip`, `DailyProgressCard`
- [ ] **Nhánh 4 (`feature/lesson04-navigation-context`):** 6 màn hình Tab/Stack, `HabitContext`, quy tắc `QT01`–`QT04`
- [ ] **Nhánh 5 (`feature/lesson05-flatlist-states`):** `FlatList` tìm kiếm, lọc, sắp xếp & đủ 4 trạng thái
- [ ] **Nhánh 6 (`feature/lesson06-progress-ui`):** `ProgressBar`, `HabitCardSkeleton`, `MotivationCarousel`
- [ ] **Nhánh 7 (`feature/lesson07-business-rules`):** Gia cố trường hợp biên & kiểm thử quy tắc `QT01`–`QT05`
- [ ] **Nhánh 8 (`feature/lesson08-habit-form`):** Form 6 trường (4 kiểu nhập) & validation tại chỗ
- [ ] **Nhánh 9 (`feature/lesson09-modal-toast`):** `ConfirmModal`, `HabitActionSheet`, `ToastBanner`
- [ ] **Nhánh 10 (`feature/lesson10-gestures-charts`):** Cử chỉ vuốt kèm nút thay thế, biểu tượng & Biểu đồ cột 7 ngày
- [ ] **Nhánh 11 (`feature/sqlite-storage`):** Lưu trữ bền vững `expo-sqlite` (4 bảng) & Demo Seeder 12 tuần
- [ ] **Nhánh 12 (`feature/heatmap-12-weeks`):** **Câu mở rộng** — Lịch nhiệt 12 tuần tự dựng bằng `View` & `DayDetailScreen`
- [ ] **Nhánh 13 (`chore/release-v1.0`):** Hoàn thiện ảnh màn hình, kiểm thử toàn diện & gắn tag `v1.0`

---

## 👥 7. Bảng phân công nhiệm vụ

**Lớp:** `DHCNT24B` · **Nhóm:** `05`

| STT | MSSV | Họ và tên | Vai trò / Nhiệm vụ chính |
| :---: | :---: | :--- | :--- |
| 1 | `0024417329` | **Nguyễn Huỳnh Phúc Thịnh** | Khởi tạo dự án Expo & cấu trúc nguồn, `theme.ts`, Core UI & Flexbox (`TodayScreen`), quản lý kho GitHub *(cập nhật tiếp theo tiến độ)* |
| 2 | `0024417316` | **Nguyễn Trọng Phúc** | Điều hướng 6 màn hình (Tab/Stack), `HabitContext`, quy tắc nghiệp vụ `QT01`–`QT04` & `HabitDetailScreen` *(cập nhật tiếp theo tiến độ)* |
| 3 | `0024417763` | **Nguyễn Diệp Phát** | *(Cập nhật các nhánh chức năng & tệp mã nguồn phụ trách)* |

---

<div align="center">
  <sub>Phát triển cho học phần <strong>IN4203 – Lập trình cho thiết bị di động</strong> · Trường Đại học Đồng Tháp</sub>
</div>
