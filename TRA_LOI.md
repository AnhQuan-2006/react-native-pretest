
*PHẦN 1. PHÂN TÍCH YÊU CẦU

1.1. Xác định dữ liệu đầu vào và kết quả giao diện cần hiển thị
Dữ liệu đầu vào: Nội dung văn bản do người dùng nhập vào ô TextInput. Nội dung có thể là một ghi chú ngắn, ví dụ: “Hôm nay tôi học React Native”.

Kết quả giao diện cần hiển thị:
- Tiêu đề ứng dụng “Ghi nhớ nhanh”.
- Một ô TextInput để người dùng nhập nội dung.
- Hai nút “Lưu” và “Xóa”.
- Một vùng Text để hiển thị nội dung đã lưu.
- Khi chưa có nội dung được lưu, hiển thị thông báo “Chưa lưu nội dung”.
  
1.2. Nêu ít nhất hai giá trị state cần quản lý và vai trò của mỗi state
Ứng dụng sử dụng useState để quản lý hai giá trị:
- inputText: lưu nội dung người dùng đang nhập trong TextInput. Giá trị được cập nhật khi người dùng thay đổi nội dung.
- savedText: lưu nội dung đã được xác nhận bằng nút “Lưu” và được dùng để hiển thị kết quả.
Việc tách hai state giúp phân biệt nội dung đang nhập với nội dung đã lưu.

1.3. Mô tả luồng xử lý khi nhập, nhấn Lưu và nhấn Xóa
- Khi nhập: Người dùng nhập nội dung vào TextInput. onChangeText cập nhật giá trị inputText.
- Khi nhấn Lưu: Ứng dụng lấy nội dung từ inputText và dùng trim() để loại bỏ khoảng trắng ở đầu và cuối. Nếu nội dung sau khi xử lý không rỗng thì cập nhật savedText. Nếu nội dung rỗng thì không cập nhật, nhờ đó kết quả đã lưu trước đó không bị ghi đè.
- Khi nhấn Xóa: Ứng dụng đặt inputText và savedText về chuỗi rỗng. Giao diện trở về trạng thái ban đầu và hiển thị “Chưa lưu nội dung”.
  
1.4. Chỉ ra một tình huống đầu vào không hợp lệ và cách xử lý
Một tình huống không hợp lệ là người dùng chỉ nhập dấu cách hoặc để trống ô nhập rồi nhấn “Lưu”.

Ứng dụng dùng trim() để loại bỏ khoảng trắng ở đầu và cuối chuỗi. Nếu kết quả là chuỗi rỗng ('') thì không lưu và không ghi đè nội dung cũ. Ví dụ, chuỗi gồm nhiều dấu cách sau khi gọi trim() sẽ trở thành chuỗi rỗng.

*PHẦN 2. LẬP TRÌNH ỨNG DỤNG
Ứng dụng được viết trong App.js bằng React Native. Các thành phần giao diện sử dụng gồm View, Text, TextInput và Pressable. Hai state inputText và savedText được quản lý bằng useState.

Các chức năng được triển khai:
- Nhập nội dung bằng TextInput và cập nhật state qua onChangeText.
- Nhấn “Lưu” để loại khoảng trắng đầu/cuối bằng trim() và cập nhật nội dung đã lưu nếu chuỗi hợp lệ.
- Không ghi đè nội dung đã lưu khi ô nhập rỗng hoặc chỉ có khoảng trắng.
- Nhấn “Xóa” để đưa cả nội dung nhập và nội dung đã lưu về chuỗi rỗng.
- Khi chưa có nội dung đã lưu, giao diện hiển thị “Chưa lưu nội dung”.
Tệp mã nguồn: App.js (đặt riêng trong repository GitHub).

Link Expo Snack :https://snack.expo.dev/@anhquan2006/ghinhonhanh

*PHẦN 3. PHÁT HIỆN VÀ SỬA LỖI

3.1. Xác định dòng có lỗi
Dòng 6 có lỗi:
<Button title="Tăng" onPress={increase()} />

3.2. Giải thích hiện tượng có thể xảy ra và nguyên nhân
increase() là lời gọi hàm trực tiếp. Vì vậy, hàm được thực thi ngay trong quá trình component đang tạo giao diện, thay vì chờ người dùng nhấn nút. Hàm gọi setCount(count + 1), làm state thay đổi và component render lại. Việc gọi hàm ngay trong lúc render có thể tạo vòng lặp cập nhật và dẫn đến lỗi “Too many re-renders”.

Nguyên nhân là onPress cần được truyền tham chiếu hàm để gọi khi có thao tác nhấn, không phải gọi hàm ngay tại vị trí khai báo thuộc tính.

3.3. Viết cách sửa đúng (chỉ phần cần sửa)
Sửa dòng 6 thành:
<Button title="Tăng" onPress={increase} />
Khi đó, hàm increase chỉ được gọi khi người dùng nhấn nút “Tăng”.

*PHẦN 4. KIỂM THỬ VÀ GIẢI THÍCH
Chưa tự điền kết quả quan sát hoặc kết luận Đạt khi chưa thực hiện phép thử. Sau khi chạy ứng dụng, thay “Chưa kiểm chứng” bằng kết quả thực tế.

T1 – Dữ liệu hợp lệ
- Dữ liệu / trạng thái ban đầu: Ô nhập trống, chưa có nội dung được lưu.
- Hành động thực hiện: Hôm nay tôi kiểm tra môn học React Native., sau đó nhấn “Lưu”.
- Kết quả mong đợi: Hiển thị Nội dung đã lưu: Hôm nay tôi kiểm tra môn học React Native..
- Kết quả quan sát: Chưa kiểm chứng.
- Kết luận: Chưa kiểm chứng.
  
T2 – Chuỗi rỗng
- Dữ liệu / trạng thái ban đầu: Đã lưu  nội dung kiểm tra môn React Native; ô nhập đang trống.
- Hành động thực hiện: Để ô nhập trống và nhấn “Lưu”.
- Kết quả mong đợi: Nội dung cũ vẫn được giữ nguyên, không bị ghi đè.
- Kết quả quan sát: Chưa kiểm chứng.
- Kết luận: Chưa kiểm chứng.
  
T3 – Chuỗi chỉ có khoảng trắng
- Dữ liệu / trạng thái ban đầu: Đã lưu nội dung kiểm tra môn React Native.
- Hành động thực hiện: Nhập một số dấu cách vào ô nhập rồi nhấn “Lưu”.
- Kết quả mong đợi: Nội dung cũ Học React Native vẫn được giữ nguyên, không bị ghi đè.
- Kết quả quan sát: Chưa kiểm chứng.
- Kết luận: Chưa kiểm chứng.
  
T4 – Thao tác Xóa
- Dữ liệu / trạng thái ban đầu: Ô nhập có nội dung Tôi đang làm bài kiểm tra môn học React Native và nội dung này đã được lưu.
- Hành động thực hiện: Nhấn nút “Xóa”.
- Kết quả mong đợi: Ô nhập trở về trống, kết quả hiển thị “Chưa lưu nội dung”.
- Kết quả quan sát: Chưa kiểm chứng.
- Kết luận: Chưa kiểm chứng.
