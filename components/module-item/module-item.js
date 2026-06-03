Component({
  properties: {
    module: {
      type: Object,
      value: {}
    }
  },
  methods: {
    openModule() {
      this.triggerEvent('open', { module: this.data.module });
    }
  }
});
