const { modules } = require('../../utils/modules.js');

Page({
  data: {
    keyword: '',
    modules,
    filteredModules: modules
  },

  onSearchInput(e) {
    const keyword = (e.detail.value || '').trim();
    this.setData({
      keyword,
      filteredModules: this.filterModules(keyword)
    });
  },

  clearKeyword() {
    this.setData({
      keyword: '',
      filteredModules: this.data.modules
    });
  },

  filterModules(keyword) {
    if (!keyword) return this.data.modules;

    return this.data.modules.filter((item) => (
      item.name.includes(keyword) ||
      item.category.includes(keyword) ||
      item.desc.includes(keyword)
    ));
  },

  openModule(e) {
    const path = e.currentTarget.dataset.path;
    if (!path) return;
    wx.navigateTo({ url: path });
  }
});
