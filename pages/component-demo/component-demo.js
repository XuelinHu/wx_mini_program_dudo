Page({
  data: {
    childMessage: '等待子组件事件',
    sampleModule: {
      id: 'custom-1',
      name: '组件列表项演示',
      category: '九、自定义组件基础',
      desc: '这是传给 module-item 的 module 对象（父传子）',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/component-demo/component-demo'
    },
    codeSnippet: `<!-- 父传子 -->\n<simple-card title="标题" desc="描述" />\n<module-item module="{{sampleModule}}" bind:open="onModuleOpen" />\n\n// 子传父\nthis.triggerEvent('open', { module: this.data.module })`
  },

  onCardTap(e) {
    this.setData({ childMessage: `simple-card 触发 cardtap：${e.detail.title}` });
  },

  onModuleOpen(e) {
    this.setData({ childMessage: `module-item 触发 open：${e.detail.module.name}` });
  }
});
