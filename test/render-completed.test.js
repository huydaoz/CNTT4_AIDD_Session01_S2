const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { renderTitleWithCompleted } = require('../src/render');

test('tiêu đề giữ số việc quá hạn và đếm việc đã hoàn thành', () => {
  assert.strictEqual(
    renderTitleWithCompleted(tasks, new Date(2026, 11, 7, 9, 0)),
    'Việc của nhóm · 1 quá hạn · 1 hoàn thành'
  );
});

test('tiêu đề hiển thị 0 việc hoàn thành khi chưa có việc nào xong', () => {
  const incompleteTasks = tasks.map(task => ({ ...task, done: false }));
  assert.strictEqual(
    renderTitleWithCompleted(incompleteTasks, new Date(2026, 11, 7, 9, 0)),
    'Việc của nhóm · 2 quá hạn · 0 hoàn thành'
  );
});
