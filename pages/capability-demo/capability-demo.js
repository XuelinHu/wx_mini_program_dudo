const { getTodos, saveTodos } = require('../../utils/storage.js');
const { getThemeConfig } = require('../../utils/theme.js');

function mockFetch(pageNo = 1, pageSize = 5) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const list = Array.from({ length: pageSize }).map((_, i) => ({
        id: `${pageNo}-${i + 1}`,
        title: `模拟请求数据项 ${pageNo}-${i + 1}`
      }));
      resolve(list);
    }, 600);
  });
}

Page({
  data: {
    username: wx.getStorageSync('demoUsername') || '',
    todoInput: '',
    todos: [],
    theme: wx.getStorageSync('theme') || 'light',
    themeConfig: getThemeConfig(wx.getStorageSync('theme') || 'light'),
    requestList: [],
    pageNo: 1,
    loadingMore: false,
    codeSnippet: `wx.setStorageSync('key', value)\nconst value = wx.getStorageSync('key')\nPage({ onPullDownRefresh() {}, onReachBottom() {} })`
  },

  async onLoad() {
    this.setData({ todos: getTodos() });
    await this.loadRequestData(true);
  },

  onUsernameInput(e) {
    this.setData({ username: e.detail.value });
  },

  saveUsername() {
    wx.setStorageSync('demoUsername', this.data.username);
    wx.showToast({ title: '已保存输入', icon: 'success' });
  },

  onTodoInput(e) {
    this.setData({ todoInput: e.detail.value });
  },

  addTodo() {
    const text = this.data.todoInput.trim();
    if (!text) return;
    const next = this.data.todos.concat({ id: Date.now(), text, done: false });
    saveTodos(next);
    this.setData({ todos: next, todoInput: '' });
  },

  toggleTodo(e) {
    const id = Number(e.currentTarget.dataset.id);
    const next = this.data.todos.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
    saveTodos(next);
    this.setData({ todos: next });
  },

  removeTodo(e) {
    const id = Number(e.currentTarget.dataset.id);
    const next = this.data.todos.filter((item) => item.id !== id);
    saveTodos(next);
    this.setData({ todos: next });
  },

  switchTheme() {
    const theme = this.data.theme === 'light' ? 'dark' : 'light';
    wx.setStorageSync('theme', theme);
    getApp().globalData.theme = theme;
    this.setData({ theme, themeConfig: getThemeConfig(theme) });
  },

  async loadRequestData(reset = false) {
    if (this.data.loadingMore) return;
    this.setData({ loadingMore: true });

    const pageNo = reset ? 1 : this.data.pageNo;
    const list = await mockFetch(pageNo, 5);
    const requestList = reset ? list : this.data.requestList.concat(list);

    this.setData({
      requestList,
      pageNo: pageNo + 1,
      loadingMore: false
    });
  },

  async onPullDownRefresh() {
    await this.loadRequestData(true);
    wx.stopPullDownRefresh();
    wx.showToast({ title: '已刷新数据', icon: 'success' });
  },

  async onReachBottom() {
    await this.loadRequestData(false);
  }
});
