Page({
  data: {
    lifeLogs: [],
    codeSnippet: `wx.navigateTo({ url: '/pages/feedback-demo/feedback-demo?from=navigation' })\nwx.redirectTo({ url: '/pages/basic-view/basic-view' })\nwx.switchTab({ url: '/pages/notebook/notebook' })\nwx.reLaunch({ url: '/pages/home/home' })\nwx.navigateBack({ delta: 1 })`
  },

  addLifeLog(text) {
    const next = this.data.lifeLogs.concat(`${new Date().toLocaleTimeString()} - ${text}`);
    this.setData({ lifeLogs: next.slice(-8) });
  },

  onLoad(options) {
    this.addLifeLog(`onLoad，参数 source=${options.source || '无'}`);
  },

  onShow() {
    this.addLifeLog('onShow');
  },

  onHide() {
    this.addLifeLog('onHide');
  },

  onUnload() {
    this.addLifeLog('onUnload');
  },

  toByNavigate() {
    wx.navigateTo({
      url: '/pages/feedback-demo/feedback-demo?from=navigation&msg=hello'
    });
  },

  toByRedirect() {
    wx.redirectTo({
      url: '/pages/basic-view/basic-view'
    });
  },

  toBySwitchTab() {
    wx.switchTab({
      url: '/pages/notebook/notebook'
    });
  },

  toByReLaunch() {
    wx.reLaunch({
      url: '/pages/home/home'
    });
  },

  backOne() {
    wx.navigateBack({ delta: 1 });
  }
});
