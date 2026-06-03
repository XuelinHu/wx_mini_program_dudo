Page({
  data: {
    useRound: true,
    codeSnippet: `.row { display:flex; gap:16rpx; }\n.block-box { display:block; }\n.inline-box { display:inline-block; }\n.card { margin:20rpx; padding:20rpx; border-radius:16rpx; }\n.size-demo { width: 300rpx; height: 120rpx; }`
  },

  toggleRound() {
    this.setData({ useRound: !this.data.useRound });
  }
});
