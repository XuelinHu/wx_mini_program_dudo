Page({
  data: {
    notes: []
  },

  onShow() {
    const notes = wx.getStorageSync('learningNotes') || [];
    this.setData({ notes: notes.slice().reverse() });
  },

  clearNotes() {
    wx.showModal({
      title: 'Notice',
      content: 'Clear all learning notes?',
      success: (res) => {
        if (!res.confirm) return;
        wx.removeStorageSync('learningNotes');
        this.setData({ notes: [] });
      }
    });
  }
});
