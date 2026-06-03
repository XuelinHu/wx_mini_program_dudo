Page({
  data: {
    count: 0,
    inputValue: '',
    statusText: '等待操作',
    codeSnippet: `<view bindtap="outerTap">\n  <view catchtap="innerTap">内层</view>\n</view>\n<input bindinput="onInput" />\n<button bindtap="toggleStatus">切换状态</button>\n<button bindlongpress="onLongPress">长按</button>`
  },

  outerTap() {
    this.setData({ statusText: '触发了外层 bindtap' });
  },

  innerTap() {
    this.setData({ statusText: '触发了内层 catchtap（阻止冒泡）' });
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  toggleStatus() {
    const next = this.data.count + 1;
    this.setData({ count: next, statusText: `点击切换次数：${next}` });
  },

  onLongPress() {
    this.setData({ statusText: '检测到长按事件' });
    wx.vibrateShort();
  },

  writeNote() {
    const notes = wx.getStorageSync('learningNotes') || [];
    const record = {
      time: new Date().toLocaleString(),
      text: `事件页记录：输入“${this.data.inputValue || '空'}”，点击次数 ${this.data.count}`
    };
    notes.push(record);
    wx.setStorageSync('learningNotes', notes);
    wx.showToast({ title: '已写入学习笔记', icon: 'success' });
  }
});
