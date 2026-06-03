Page({
  data: {
    username: '',
    intro: '',
    hobbies: ['阅读'],
    gender: '男',
    openNotify: true,
    score: 40,
    cityIndex: 0,
    cityList: ['北京', '上海', '深圳', '杭州'],
    resultText: '',
    codeSnippet: `<form bindsubmit="onSubmit">\n  <input name="username" />\n  <textarea name="intro" />\n  <checkbox-group bindchange="onHobbyChange">...</checkbox-group>\n  <radio-group bindchange="onGenderChange">...</radio-group>\n  <switch bindchange="onSwitchChange"/>\n  <slider bindchange="onSliderChange"/>\n  <picker mode="selector" range="{{cityList}}"/>\n</form>`
  },

  onInput(e) { this.setData({ username: e.detail.value }); },
  onIntroInput(e) { this.setData({ intro: e.detail.value }); },
  onHobbyChange(e) { this.setData({ hobbies: e.detail.value }); },
  onGenderChange(e) { this.setData({ gender: e.detail.value }); },
  onSwitchChange(e) { this.setData({ openNotify: e.detail.value }); },
  onSliderChange(e) { this.setData({ score: e.detail.value }); },
  onCityChange(e) { this.setData({ cityIndex: Number(e.detail.value) }); },

  onSubmit(e) {
    const formData = e.detail.value;
    const resultText = `提交成功：${formData.username || '未填姓名'}，城市 ${this.data.cityList[this.data.cityIndex]}，评分 ${this.data.score}`;
    this.setData({ resultText });
    wx.showToast({ title: '表单已提交', icon: 'success' });
  },

  onReset() {
    this.setData({
      username: '', intro: '', hobbies: ['阅读'], gender: '男', openNotify: true,
      score: 40, cityIndex: 0, resultText: ''
    });
  }
});
