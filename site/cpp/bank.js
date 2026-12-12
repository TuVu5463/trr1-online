const bank=[
 {
  "id": "TRR001",
  "name": "Xâu nhị phân · Thuận",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả xâu độ dài n chỉ gồm 0 và 1 theo thứ tự từ điển tăng dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Một số n (1 ≤ n ≤ 12).",
  "out": "Mỗi dòng một xâu, viết liền và giữ các số 0 đầu."
 },
 {
  "id": "TRR002",
  "name": "Xâu nhị phân · Ngược",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả xâu độ dài n chỉ gồm 0 và 1 theo thứ tự từ điển giảm dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Một số n (1 ≤ n ≤ 12).",
  "out": "Mỗi dòng một xâu, viết liền và giữ các số 0 đầu."
 },
 {
  "id": "TRR003",
  "name": "Tổ hợp chập k của n · Thuận",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả tập con gồm k phần tử của {1,…,n} theo thứ tự từ điển tăng dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Hai số n k (1 ≤ k ≤ n ≤ 14).",
  "out": "Mỗi dòng k số tăng dần, cách nhau bằng dấu cách."
 },
 {
  "id": "TRR004",
  "name": "Tổ hợp chập k của n · Ngược",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả tập con gồm k phần tử của {1,…,n} theo thứ tự từ điển giảm dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Hai số n k (1 ≤ k ≤ n ≤ 14).",
  "out": "Mỗi dòng k số tăng dần, cách nhau bằng dấu cách."
 },
 {
  "id": "TRR005",
  "name": "Hoán vị · Thuận",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả hoán vị của 1,…,n theo thứ tự từ điển tăng dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Một số n (1 ≤ n ≤ 7).",
  "out": "Mỗi dòng n số cách nhau bằng dấu cách."
 },
 {
  "id": "TRR006",
  "name": "Hoán vị · Ngược",
  "group": "Thuật toán sinh",
  "desc": "Liệt kê tất cả hoán vị của 1,…,n theo thứ tự từ điển giảm dần. So sánh từng phần tử từ trái sang phải.",
  "inp": "Một số n (1 ≤ n ≤ 7).",
  "out": "Mỗi dòng n số cách nhau bằng dấu cách."
 },
 {
  "id": "TRR007",
  "name": "Cái túi 0/1 · Duyệt toàn bộ",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần để tổng giá trị lớn nhất, tổng trọng lượng không vượt V. Có thể chọn rỗng. Hãy thử duyệt tất cả phương án khả thi.",
  "inp": "Dòng đầu n V. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị). 1 ≤ V ≤ 500, 1 ≤ wᵢ, cᵢ ≤ 1000. 1 ≤ n ≤ 20. Mọi dữ liệu đều nguyên.",
  "out": "In tổng giá trị lớn nhất. Dòng 2 in n số 0/1 theo thứ tự vật ban đầu, 1 là chọn, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR008",
  "name": "Cái túi 0/1 · Nhánh cận",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần để tổng giá trị lớn nhất, tổng trọng lượng không vượt V. Có thể chọn rỗng. Dùng nhánh cận. Ưu tiên tỷ lệ giá trị/trọng lượng cao, chặn trên bằng túi phân số.",
  "inp": "Dòng đầu n V. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị). 1 ≤ V ≤ 500, 1 ≤ wᵢ, cᵢ ≤ 1000. 1 ≤ n ≤ 60. Mọi dữ liệu đều nguyên.",
  "out": "In tổng giá trị lớn nhất. Dòng 2 in n số 0/1 theo thứ tự vật ban đầu, 1 là chọn, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR009",
  "name": "Cái túi 0/1 · Truy vết tối ưu",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần để tổng giá trị lớn nhất, tổng trọng lượng không vượt V. Có thể chọn rỗng. Giữ đúng thứ tự chỉ số ban đầu.",
  "inp": "Dòng đầu n V. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị). 1 ≤ V ≤ 500, 1 ≤ wᵢ, cᵢ ≤ 1000. 1 ≤ n ≤ 20. Mọi dữ liệu đều nguyên.",
  "out": "In tổng giá trị lớn nhất. Dòng thứ hai in n số 0/1 cách nhau, 1 là chọn. Lấy dãy lớn nhất theo thứ tự từ điển."
 },
 {
  "id": "TRR010",
  "name": "Cái túi 0/1 · Đếm phương án",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần để tổng giá trị lớn nhất, tổng trọng lượng không vượt V. Có thể chọn rỗng. Hai phương án khác nhau nếu khác tập chỉ số vật đã chọn.",
  "inp": "Dòng đầu n V. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị). 1 ≤ V ≤ 500, 1 ≤ wᵢ, cᵢ ≤ 1000. 1 ≤ n ≤ 20. Mọi dữ liệu đều nguyên.",
  "out": "In tổng giá trị lớn nhất. Dòng 2 in n số 0/1 theo thứ tự vật ban đầu, 1 là chọn, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu. Dòng 3 in số phương án tối ưu."
 },
 {
  "id": "TRR011",
  "name": "Người đi du lịch · Duyệt toàn bộ",
  "group": "Người đi du lịch",
  "desc": "Từ thành phố 1, qua mỗi thành phố khác đúng một lần rồi về 1 với tổng chi phí nhỏ nhất. Chi phí có thể bất đối xứng. Hãy thử duyệt tất cả phương án khả thi.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ i đến j. Đường chéo bằng 0, các giá trị khác từ 1 đến 200. 2 ≤ n ≤ 10. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n+1 thành phố gồm cả hai đầu 1, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR012",
  "name": "Người đi du lịch · Nhánh cận",
  "group": "Người đi du lịch",
  "desc": "Từ thành phố 1, qua mỗi thành phố khác đúng một lần rồi về 1 với tổng chi phí nhỏ nhất. Chi phí có thể bất đối xứng. Dùng nhánh cận. Thử cạnh rẻ trước, chặn dưới bằng số cạnh còn thiếu nhân cạnh rẻ nhất ngoài đường chéo.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ i đến j. Đường chéo bằng 0, các giá trị khác từ 1 đến 200. 2 ≤ n ≤ 16. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n+1 thành phố gồm cả hai đầu 1, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR013",
  "name": "Người đi du lịch · Truy vết tối ưu",
  "group": "Người đi du lịch",
  "desc": "Từ thành phố 1, qua mỗi thành phố khác đúng một lần rồi về 1 với tổng chi phí nhỏ nhất. Chi phí có thể bất đối xứng. Giữ đúng thứ tự chỉ số ban đầu.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ i đến j. Đường chéo bằng 0, các giá trị khác từ 1 đến 200. 2 ≤ n ≤ 10. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng thứ hai in n+1 thành phố kể cả hai đầu 1, cách nhau. Lấy dãy nhỏ nhất theo thứ tự từ điển."
 },
 {
  "id": "TRR014",
  "name": "Người đi du lịch · Đếm phương án",
  "group": "Người đi du lịch",
  "desc": "Từ thành phố 1, qua mỗi thành phố khác đúng một lần rồi về 1 với tổng chi phí nhỏ nhất. Chi phí có thể bất đối xứng. Hai phương án khác nhau nếu khác thứ tự thăm. Hai chiều ngược nhau tính riêng nếu dãy khác nhau.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ i đến j. Đường chéo bằng 0, các giá trị khác từ 1 đến 200. 2 ≤ n ≤ 10. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n+1 thành phố gồm cả hai đầu 1, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu. Dòng 3 in số phương án tối ưu."
 },
 {
  "id": "TRR015",
  "name": "Phân việc · Duyệt toàn bộ",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc cho đúng một người sao cho tổng chi phí nhỏ nhất. Hãy thử duyệt tất cả phương án khả thi.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ 1 đến 200. Hàng i là người i, cột j là việc j. 1 ≤ n ≤ 9. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n chỉ số việc theo thứ tự người 1 đến n, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR016",
  "name": "Phân việc · Nhánh cận",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc cho đúng một người sao cho tổng chi phí nhỏ nhất. Dùng nhánh cận. Thử việc rẻ trước, chặn dưới bằng tổng cực tiểu các hàng chưa giao.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ 1 đến 200. Hàng i là người i, cột j là việc j. 1 ≤ n ≤ 16. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n chỉ số việc theo thứ tự người 1 đến n, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR017",
  "name": "Phân việc · Truy vết tối ưu",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc cho đúng một người sao cho tổng chi phí nhỏ nhất. Giữ đúng thứ tự chỉ số ban đầu.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ 1 đến 200. Hàng i là người i, cột j là việc j. 1 ≤ n ≤ 9. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng thứ hai in n số cách nhau, số thứ i là việc của người i (đánh số từ 1). Lấy dãy nhỏ nhất theo thứ tự từ điển."
 },
 {
  "id": "TRR018",
  "name": "Phân việc · Đếm phương án",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc cho đúng một người sao cho tổng chi phí nhỏ nhất. Hai phương án khác nhau nếu khác việc của ít nhất một người.",
  "inp": "Dòng đầu n. Tiếp theo n dòng, mỗi dòng n chi phí từ 1 đến 200. Hàng i là người i, cột j là việc j. 1 ≤ n ≤ 9. Mọi dữ liệu đều nguyên.",
  "out": "In chi phí nhỏ nhất. Dòng 2 in n chỉ số việc theo thứ tự người 1 đến n, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu. Dòng 3 in số phương án tối ưu."
 },
 {
  "id": "TRR019",
  "name": "Chọn đúng k vật",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần, tổng trọng lượng không vượt V. Tối đa hóa tổng giá trị. Phải chọn đúng k vật khác nhau. k có thể bằng 0.",
  "inp": "Dòng đầu n V k. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị), từ 1 đến 20. 1 ≤ V ≤ 100. 1 ≤ n ≤ 14. 0 ≤ k ≤ n. Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n số 0/1 theo thứ tự vật ban đầu, 1 là chọn, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR020",
  "name": "Hai vật xung khắc",
  "group": "Cái túi 0/1",
  "desc": "Chọn mỗi vật tối đa một lần, tổng trọng lượng không vượt V. Tối đa hóa tổng giá trị. Không được cùng chọn hai vật mang chỉ số a và b. Có thể chọn rỗng.",
  "inp": "Dòng đầu n V a b. Tiếp theo n dòng wᵢ cᵢ (trọng lượng, giá trị), từ 1 đến 20. 1 ≤ V ≤ 100. 2 ≤ n ≤ 14. 1 ≤ a, b ≤ n, a ≠ b. Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n số 0/1 theo thứ tự vật ban đầu, 1 là chọn, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR021",
  "name": "Điểm giao trước điểm nhận",
  "group": "Người đi du lịch",
  "desc": "Xuất phát từ 1, thăm mỗi thành phố khác đúng một lần rồi về 1. Tối thiểu hóa chi phí trên đồ thị có hướng. Phải thăm a trước b, không nhất thiết liên tiếp.",
  "inp": "Dòng đầu n a b. Tiếp theo n hàng, mỗi hàng n chi phí từ i tới j. Đường chéo 0. Cạnh có thật từ 1 đến 30. 3 ≤ n ≤ 8. 2 ≤ a, b ≤ n, a ≠ b. Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n+1 thành phố gồm cả hai đầu 1, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR022",
  "name": "Đường một chiều bị đóng",
  "group": "Người đi du lịch",
  "desc": "Xuất phát từ 1, thăm mỗi thành phố khác đúng một lần rồi về 1. Tối thiểu hóa chi phí trên đồ thị có hướng. Chi phí −1 biểu thị cạnh không tồn tại, kể cả cạnh trở về 1.",
  "inp": "Dòng đầu n. Tiếp theo n hàng, mỗi hàng n chi phí từ i tới j. Đường chéo 0. Cạnh có thật từ 1 đến 30. 2 ≤ n ≤ 8.  Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n+1 thành phố gồm cả hai đầu 1, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR023",
  "name": "Kỹ năng bắt buộc",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc đúng một người. Tối thiểu hóa tổng chi phí. Chi phí −1 nghĩa là người i không thể nhận việc j.",
  "inp": "Dòng đầu n. Tiếp theo n hàng, mỗi hàng n chi phí của người i làm việc j. Việc hợp lệ có chi phí 1 đến 30. 1 ≤ n ≤ 8.  Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n chỉ số việc theo thứ tự người 1 đến n, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 },
 {
  "id": "TRR024",
  "name": "Giữ đúng k vị trí",
  "group": "Phân việc",
  "desc": "Giao mỗi người đúng một việc, mỗi việc đúng một người. Tối thiểu hóa tổng chi phí. Đúng k người i phải được giao việc i. Những người khác đều phải đổi việc.",
  "inp": "Dòng đầu n k. Tiếp theo n hàng, mỗi hàng n chi phí của người i làm việc j. Việc hợp lệ có chi phí 1 đến 30. 1 ≤ n ≤ 8. 0 ≤ k ≤ n. Các số đều nguyên, chỉ số tính từ 1.",
  "out": "Nếu vô nghiệm, chỉ in -1. Nếu có nghiệm, dòng 1 in giá trị tối ưu. Dòng 2 in n chỉ số việc theo thứ tự người 1 đến n, cách nhau bằng dấu cách. Chấp nhận mọi phương án tối ưu."
 }
]