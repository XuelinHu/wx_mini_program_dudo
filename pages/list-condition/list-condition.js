Page({
  data: {
    showDetail: true,
    useHidden: false,
    lessons: [
      { id: 1, title: 'wx:for 列表循环', done: true },
      { id: 2, title: 'wx:if 条件渲染', done: false },
      { id: 3, title: 'template 与 block', done: false }
    ],
    codeSnippet: `<block wx:for="{{lessons}}" wx:key="id">\n  <view>{{item.title}}</view>\n</block>\n<view wx:if="{{showDetail}}">显示详情</view>\n<view hidden="{{useHidden}}">hidden 控制显示</view>\n<template is="lessonTpl" data="{{item}}"/>`
  },

  toggleIf() {
    this.setData({ showDetail: !this.data.showDetail });
  },

  toggleHidden() {
    this.setData({ useHidden: !this.data.useHidden });
  },

  addLesson() {
    const nextId = this.data.lessons.length + 1;
    const next = this.data.lessons.concat({ id: nextId, title: `新条目 ${nextId}`, done: false });
    this.setData({ lessons: next });
  },

  clearLessons() {
    this.setData({ lessons: [] });
  }
});
