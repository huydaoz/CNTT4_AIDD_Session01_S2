const { tasks } = require('./tasks');
const { renderTitleWithCompleted } = require('./render');
console.log(renderTitleWithCompleted(tasks, new Date()));
