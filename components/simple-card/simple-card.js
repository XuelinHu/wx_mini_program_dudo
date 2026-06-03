Component({
  properties: {
    title: {
      type: String,
      value: '标题'
    },
    desc: {
      type: String,
      value: ''
    }
  },
  methods: {
    handleTap() {
      this.triggerEvent('cardtap', { title: this.data.title });
    }
  }
});
