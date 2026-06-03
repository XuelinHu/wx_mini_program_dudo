const TODO_KEY = 'playgroundTodos';

function getTodos() {
  return wx.getStorageSync(TODO_KEY) || [];
}

function saveTodos(list) {
  wx.setStorageSync(TODO_KEY, list);
}

module.exports = {
  getTodos,
  saveTodos
};
