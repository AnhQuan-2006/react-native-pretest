
## 1. Link ứng dụng: https://snack.expo.dev/@anhquan2006/ghinhonhanh


## 2. Thông tin ứng dụng
- Tên ứng dụng: Ghi nhớ nhanh
- Project: GhiNhoNhanh
- Ngôn ngữ: JavaScript
- Framework: React Native
- File chính: App.js

## 3. Chức năng
- Nhập nội dung cần ghi nhớ.
- Nhấn Lưu để hiển thị nội dung.
- Kiểm tra dữ liệu bằng `trim()`.
- Nhấn Xóa để đưa ứng dụng về ban đầu.
- Hiển thị thông báo khi chưa có nội dung.

## 4. Thành phần sử dụng

| Thành phần | Chức năng |
|---|---|
| View, Text | Hiển thị giao diện |
| TextInput | Nhập nội dung |
| Pressable | Tạo nút bấm |
| useState | Quản lý dữ liệu |
| onPress | Xử lý sự kiện |

## 6. Hình ảnh minh chứng

### 6.1. Giao diện ban đầu

<img width="383" height="444" alt="Giao diện ban đầu" src="https://github.com/user-attachments/assets/f09f255b-d16b-4308-92d9-5d454a41c8e2" />

### 6.2. Sau khi lưu nội dung

<img width="383" height="444" alt="Sau khi lưu" src="https://github.com/user-attachments/assets/162cb530-3025-4da7-940b-d56d1091bc8b" />

### 6.3. Sau khi xóa
Ứng dụng trở về giao diện ban đầu.

## 7. Kiểm thử

| Mã | Thao tác | Kết quả mong đợi |
|---|---|---|
| T1 | Nhập nội dung và Lưu | Hiển thị nội dung |
| T2 | Để trống và Lưu | Không lưu |
| T3 | Nhập dấu cách và Lưu | Không lưu |
| T4 | Nhấn Xóa | Xóa toàn bộ nội dung |

## 8. Kết luận
Ứng dụng hoàn thành các chức năng theo yêu cầu, giúp em làm quen với cách sử dụng State, TextInput và Pressable trong React Native.
