'use strict';
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (Array.isArray(raw)) {
    const maxId = raw.reduce((m, t) => Math.max(m, t.id || 0), 0);
    return { nextId: maxId + 1, tasks: raw };
  }
  return {
    nextId: typeof raw.nextId === 'number' ? raw.nextId : 1,
    tasks: Array.isArray(raw.tasks) ? raw.tasks : [],
  };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw.trim())) {
    return null;
  }
  return Number(raw.trim());
}

function isValidDueDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function handleAdd(args) {
  let due = null;
  const titleParts = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--due') {
      const value = args[i + 1];
      if (typeof value !== 'string' || !isValidDueDate(value)) {
        fail('Lỗi: Ngày hạn phải đúng dạng YYYY-MM-DD và là ngày có thật.');
      }
      due = value;
      i += 1;
    } else {
      titleParts.push(args[i]);
    }
  }
  const title = titleParts.join(' ').trim();
  if (title === '') {
    fail('Lỗi: Tên việc không được rỗng.');
  }
  const data = loadData();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) {
    task.due = due;
  }
  data.nextId += 1;
  data.tasks.push(task);
  saveData(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function handleList() {
  const data = loadData();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.tasks].sort((a, b) => a.id - b.id);
  for (const task of sorted) {
    const mark = task.done ? 'x' : ' ';
    const dueText = task.due ? ` (hạn ${task.due})` : '';
    console.log(`#${task.id} [${mark}] ${task.title}${dueText}`);
  }
}

function handleDone(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  task.done = true;
  saveData(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function handleRename(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  const newTitle = typeof args[1] === 'string' ? args[1].trim() : '';
  if (newTitle === '') {
    fail('Lỗi: Tên mới không được rỗng.');
  }
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  task.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function handleDelete(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  const data = loadData();
  const index = data.tasks.findIndex(t => t.id === id);
  if (index === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.tasks.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'add') {
  handleAdd(rest);
} else if (cmd === 'list') {
  handleList();
} else if (cmd === 'done') {
  handleDone(rest);
} else if (cmd === 'rename') {
  handleRename(rest);
} else if (cmd === 'delete') {
  handleDelete(rest);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
