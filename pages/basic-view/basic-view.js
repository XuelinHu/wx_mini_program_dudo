Page({
  data: {
    progress: 35,
    imageMode: 'aspectFit',
    richNodes: [
      { name: 'h3', attrs: { style: 'color:#1d4ed8;' }, children: [{ type: 'text', text: 'rich-text 示例标题' }] },
      { name: 'p', children: [{ type: 'text', text: '你可以用 nodes 渲染一段结构化内容。' }] }
    ],
    codeSnippet: `<view class="box">普通容器</view>\n<text selectable>可选中文本</text>\n<rich-text nodes="{{richNodes}}"></rich-text>\n<image mode="aspectFit" src="..." />\n<icon type="success" size="22"/>\n<progress percent="{{progress}}"/>`
  },

  increaseProgress() {
    const next = this.data.progress >= 100 ? 0 : this.data.progress + 15;
    this.setData({ progress: next });
  },

  changeImageMode() {
    const next = this.data.imageMode === 'aspectFit' ? 'aspectFill' : 'aspectFit';
    this.setData({ imageMode: next });
  }
});
