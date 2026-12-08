# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Trần Đăng Việt
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng; chỉ tạo đúng `todo.js` ở thư mục gốc, chạy đủ `add`, `list`, `done` và giữ nguyên `HOP_DONG.md` | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; `git status --short`: `?? todo.js` | Giữ: đúng hợp đồng, qua đủ 8/8 test lần 0 |
| 1 | Không thấy chỗ hỏng; thêm lệnh `rename` trong `todo.js`, giữ nguyên trạng thái `[x]` và từ chối tên rỗng/toàn khoảng trắng/số không tồn tại | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `git diff --stat`: chỉ đổi `todo.js` (+22/-1) | Giữ: đúng yêu cầu, không làm hỏng test lần 0 |
| 2 | Không thấy chỗ hỏng; thêm `--due YYYY-MM-DD` kiểm tra ngày có thật, lưu nguyên chuỗi ngày nên đúng ở cả 3 múi giờ (VN, UTC, New York) và giữ hạn khi `done`/`rename` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; `git diff --stat`: chỉ đổi `todo.js` (+29/-2) | Giữ: xử lý đủ ngày sai/thiếu ngày và múi giờ |
| 3 | Không thấy chỗ hỏng; thêm lệnh `delete`, lưu `nextId` riêng trong `todos.json` nên xóa việc cuối rồi thêm việc mới không dùng lại số cũ | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `git diff --stat`: chỉ đổi `todo.js` (+17/-1) | Giữ: đạt đủ 25/25 test toàn bộ 4 lần |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp (`todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 tệp (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
