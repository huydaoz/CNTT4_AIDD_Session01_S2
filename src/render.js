const { overdue } = require('./filters');
function renderTitle(tasks, now) {
  const n = overdue(tasks, now).length;
  return `Việc của nhóm · ${n} quá hạn`;
}
function renderTitleWithCompleted(tasks, now) {
  const completed = tasks.filter(t => t.done).length;
  return `${renderTitle(tasks, now)} · ${completed} hoàn thành`;
}
module.exports = { renderTitle, renderTitleWithCompleted };
