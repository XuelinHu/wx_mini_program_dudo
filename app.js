App({
  globalData: {
    theme: wx.getStorageSync('theme') || 'light',
    accentColor: wx.getStorageSync('accentColor') || '#3b82f6'
  },

  onLaunch() {
    const logs = wx.getStorageSync('appLogs') || [];
    logs.unshift(Date.now());
    wx.setStorageSync('appLogs', logs.slice(0, 20));
  }
});
