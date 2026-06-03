Page({
  data: {
    tipBar: '',
    fromInfo: '',
    codeSnippet: `wx.showToast({ title:'操作成功' })\nwx.showModal({ title:'确认', content:'是否继续？' })\nwx.showLoading({ title:'加载中' });\nsetTimeout(() => wx.hideLoading(), 1000);\nwx.showActionSheet({ itemList:['编辑','删除'] })`
  },

  onLoad(options) {
    if (options.from) {
      this.setData({ fromInfo: `来自页面：${options.from}，参数 msg=${options.msg || ''}` });
    }
  },

  showToastDemo() {
    wx.showToast({ title: '这是 Toast', icon: 'success' });
  },

  showModalDemo() {
    wx.showModal({
      title: '确认操作',
      content: '是否把提示写入页面内提示条？',
      success: (res) => {
        if (res.confirm) this.setData({ tipBar: '你在 Modal 中点击了“确定”' });
      }
    });
  },

  showLoadingDemo() {
    wx.showLoading({ title: '模拟加载中' });
    setTimeout(() => {
      wx.hideLoading();
      this.setData({ tipBar: '加载结束：请查看列表或按钮状态变化。' });
    }, 1200);
  },

  showActionSheetDemo() {
    wx.showActionSheet({
      itemList: ['收藏', '复制', '删除'],
      success: (res) => {
        this.setData({ tipBar: `你点击了第 ${res.tapIndex + 1} 项` });
      }
    });
  },

  clearTipBar() {
    this.setData({ tipBar: '' });
  }
});
