# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Trần Đăng Việt
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11–12 (`delete` và `clear` trong `commands`) | Giữ | Gắn hai lệnh mới vào `tasks.removeTask` và `tasks.clearDone` đúng mẫu các lệnh cũ, không sửa 4 lệnh cũ | `git show HEAD -- todo.js`: chỉ thêm 2 dòng vào đối tượng `commands`; `node ../chay_test.js`: 4 lệnh cũ và 2 lệnh mới gọi đúng hàm |
| `src/store.js` dòng 4–5 (`const DATA_FILE = 'todos.json'`) | Loại bỏ | Agent tự ý đổi đường dẫn tuyệt đối theo `__dirname` sang đường dẫn tương đối ngoài phạm vi yêu cầu, làm hỏng test khi chạy từ thư mục khác; khôi phục về `path.join(__dirname, '..', 'todos.json')` | `git show HEAD -- src/store.js` thấy đổi `DATA_FILE`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8 chạy từ thư mục khác`; sau khi khôi phục: `ok 8 - 0.8` |
| `src/tasks.js` dòng 55–61 (hàm `removeTask`) | Sửa | Không dùng `parseId(idText)` và không kiểm tra `index === -1`, nên khi số không tồn tại hoặc sai định dạng, `splice(-1, 1)` xóa nhầm phần tử cuối cùng của mảng; sửa dùng `parseId` và ném `UserError` khi `index === -1` | `node ../chay_test.js` trước sửa: `not ok 21 (3.2)`, `not ok 22 (3.3)`, `not ok 23 (3.4)` đều in `Đã xóa #3: In tài liệu` với mã thoát 0; sau sửa cả 3 test qua |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs')`) | Loại bỏ | Import thừa do agent tự thêm để gọi `fs.writeJsonSync`; `src/tasks.js` vốn chỉ lưu dữ liệu qua `store.save` | `git show HEAD -- src/tasks.js`: dòng 1 chỉ phục vụ dòng 67; sau khi đổi sang `store.save` thì không cần `fs` trong `src/tasks.js` |
| `src/tasks.js` dòng 63–69 (hàm `clearDone`, dòng 67 `fs.writeJsonSync`) | Sửa | `fs.writeJsonSync` không tồn tại trong mô-đun `node:fs` chuẩn của Node (agent bịa hàm của gói ngoài `fs-extra`), gây lỗi `TypeError`; sửa lại dùng `store.save({ ...data, tasks: remaining })` sẵn có | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26–28` báo `TypeError: fs.writeJsonSync is not a function`; sau sửa: `# pass 28`, `# fail 0` |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` đúng tên mà `todo.js` gọi, giữ nguyên 4 hàm cũ | `git show HEAD -- src/tasks.js`: giữ đủ `addTask, listTasks, markDone, renameTask` và thêm `removeTask, clearDone` |
