# react-native-pretest
# ỨNG DỤNG GHI NHỚ NHANH – REACT NATIVE

## 1. Giới thiệu

Ứng dụng **Ghi nhớ nhanh** được xây dựng bằng React Native trên Expo Snack. Ứng dụng giúp người dùng nhập, lưu và xóa những nội dung cần ghi nhớ một cách đơn giản.

Giao diện được thiết kế với tông màu vàng nhẹ nhàng, dễ nhìn và dễ sử dụng.

## 2. Thông tin ứng dụng

- **Tên ứng dụng:** Ghi nhớ nhanh
- **Tên project:** GhiNhoNhanh
- **Ngôn ngữ:** JavaScript
- **Framework:** React Native
- **Môi trường lập trình:** Expo Snack
- **File chính:** App.js

## 3. Mục tiêu thực hiện

- Làm quen với các thành phần giao diện cơ bản trong React Native.
- Biết sử dụng `useState` để quản lý trạng thái.
- Biết nhận dữ liệu từ người dùng bằng `TextInput`.
- Biết xử lý sự kiện nhấn nút bằng `Pressable`.
- Biết kiểm tra dữ liệu nhập trước khi lưu.
- Biết cập nhật giao diện khi trạng thái thay đổi.

## 4. Các chức năng chính

**4.1. Nhập nội dung**

Người dùng nhập nội dung cần ghi nhớ vào ô nhập liệu trên màn hình.

**4.2. Lưu nội dung**

Khi nhấn nút Lưu, ứng dụng kiểm tra nội dung nhập. Nếu nội dung hợp lệ, ứng dụng hiển thị nội dung đã lưu ở khu vực kết quả.

**4.3. Kiểm tra dữ liệu**

Ứng dụng sử dụng `trim()` để loại bỏ khoảng trắng ở đầu và cuối chuỗi. Nếu người dùng không nhập nội dung hoặc chỉ nhập dấu cách thì ứng dụng không lưu và không ghi đè nội dung cũ.

**4.4. Xóa nội dung**

Khi nhấn nút Xóa, nội dung trong ô nhập và nội dung đã lưu đều được đưa về trạng thái ban đầu.

**4.5. Hiển thị kết quả**

Nếu chưa có nội dung được lưu, ứng dụng hiển thị thông báo “Chưa lưu nội dung”.

## 5. Các thành phần React Native sử dụng

| Thành phần | Chức năng |
|---|---|
| `View` | Bố trí giao diện |
| `Text` | Hiển thị văn bản |
| `TextInput` | Nhập nội dung |
| `Pressable` | Tạo nút Lưu và Xóa |
| `useState` | Quản lý trạng thái dữ liệu |
| `onChangeText` | Cập nhật nội dung nhập |
| `onPress` | Xử lý thao tác nhấn nút |


## 7. Hướng dẫn chạy ứng dụng

1. Truy cập Expo Snack:https://snack.expo.dev/@anhquan2006/ghinhonhanh
2. Mở project GhiNhoNhanh.
3. Mở file App.js.
4. Kiểm tra mã nguồn ứng dụng.
5. Nhấn Run để chạy chương trình.
6. Thực hiện thử các chức năng nhập, lưu và xóa nội dung.

## 8. Hình ảnh minh chứng

### 8.1. Giao diện ban đầu

Ứng dụng hiển thị tiêu đề, ô nhập nội dung, nút Lưu, nút Xóa và thông báo chưa lưu nội dung.

<img width="383" height="444" alt="image" src="https://github.com/user-attachments/assets/f09f255b-d16b-4308-92d9-5d454a41c8e2" />

### 8.2. Giao diện sau khi lưu

Sau khi nhập nội dung và nhấn Lưu, ứng dụng hiển thị nội dung đã lưu ở khu vực kết quả.

<img width="383" height="444" alt="image" src="https://github.com/user-attachments/assets/162cb530-3025-4da7-940b-d56d1091bc8b" />



Sau khi nhấn Xóa, ô nhập và kết quả được làm trống, giao diện trở về trạng thái ban đầu.


## 9. Kiểm thử ứng dụng

| Mã | Nội dung kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|
| T1 | Nhập nội dung hợp lệ và nhấn Lưu | Hiển thị nội dung đã lưu | Chưa kiểm chứng |
| T2 | Để trống ô nhập và nhấn Lưu | Không ghi đè nội dung cũ | Chưa kiểm chứng |
| T3 | Nhập toàn dấu cách và nhấn Lưu | Không ghi đè nội dung cũ | Chưa kiểm chứng |
| T4 | Nhấn nút Xóa | Xóa nội dung nhập và kết quả | Chưa kiểm chứng |


