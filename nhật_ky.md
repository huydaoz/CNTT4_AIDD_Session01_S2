# Nhật ký giao việc

## Trước khi giao

Việc đã chọn: thêm số việc đã hoàn thành vào tiêu đề do ứng dụng Todo tạo.

Tiêu chí xong:
- Tiêu đề vẫn giữ số việc quá hạn hiện có và thêm số việc có `done: true`.
- Có test mới kiểm tra số hoàn thành; không sửa ba tệp test cũ.
- `npm test` đạt, không có test lỗi.

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Trước khi giao | Ứng dụng là Node.js CommonJS; `renderTitle` hiện chỉ hiển thị số việc quá hạn. Baseline: `npm test`, `# tests 4`, `# pass 4`, `# fail 0`. | Chọn bổ sung số việc hoàn thành vào tiêu đề. Tạo test mới riêng, giữ nguyên ba tệp test cũ. |

## Kế hoạch

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Người dùng cho phép mô phỏng/dùng AI khác Claude. Agent chỉ đọc được giao nhiệm vụ lập kế hoạch nhưng thất bại trước khi trả lời (`The requested model is not supported`). Test cũ yêu cầu chuỗi `renderTitle` chính xác; dữ liệu mẫu có một việc hoàn thành. Baseline: 4 test đạt. | Thực hiện trực tiếp theo kế hoạch: giữ nguyên API/chuỗi của `renderTitle`, thêm `renderTitleWithCompleted` cho app dùng, thêm test riêng, không sửa ba test cũ. |

## Diff

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Diff | Thêm `renderTitleWithCompleted` để giữ phần quá hạn cũ và nối số việc hoàn thành; `app.js` dùng tiêu đề mới; thêm `test/render-completed.test.js` cho trường hợp 1 và 0 việc hoàn thành. Ba test file cũ không đổi. | Chấp nhận phạm vi thay đổi; dùng hàm mới để tránh làm hỏng hợp đồng `renderTitle` đang được test cũ kiểm tra. |

## Lệnh

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Lệnh | Lần đầu `npm test`: `# tests 6`, `# pass 5`, `# fail 1`; test mới kỳ vọng 1 việc quá hạn dù khi ép mọi việc `done: false`, T3 cũng quá hạn. Sau khi sửa kỳ vọng: `npm test` đạt `# tests 6`, `# pass 6`, `# fail 0`. `node src/app.js` in `Việc của nhóm · 2 quá hạn · 1 hoàn thành`; `git diff --check` sạch và diff ba test cũ rỗng. | Sửa kỳ vọng của test mới thành 2 quá hạn; chấp nhận kết quả 6/6 và đầu ra app. Giữ nguyên ba test cũ. |

## Sau khi duyệt

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Sau khi duyệt | Review xác nhận chỉ đổi `app.js`, thêm helper trong `render.js`, thêm test file mới; `renderTitle` và ba test cũ giữ nguyên. Test đạt 6/6; đầu ra app đúng tiêu chí. | Duyệt thay đổi; commit các tệp mã, test mới và nhật ký, rồi đẩy lên remote người dùng cung cấp. |

Commit tính năng `3e8a492` đã được đẩy thành công lên `origin/master` của `huydaoz/CNTT4_AIDD_Session01_S2`.
