const moduleCatalog = {
  modules: [
    {
      id: 'basic-view',
      name: '基础视图组件',
      category: '一、基础视图组件',
      desc: '学习 view/text/rich-text/image/icon/progress 的基础写法',
      difficulty: '入门',
      difficultyType: 'entry',
      path: '/pages/basic-view/basic-view'
    },
    {
      id: 'form-controls',
      name: '表单组件',
      category: '二、表单组件',
      desc: '掌握 button/input/textarea/checkbox/radio/switch/slider/picker/form',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/form-controls/form-controls'
    },
    {
      id: 'layout-style',
      name: '布局与样式',
      category: '三、布局与样式基础',
      desc: '理解 flex、rpx、滚动容器、边距和背景',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/layout-style/layout-style'
    },
    {
      id: 'list-condition',
      name: '列表与条件渲染',
      category: '四、列表与条件渲染',
      desc: '掌握 wx:for / wx:if / hidden / template / block',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/list-condition/list-condition'
    },
    {
      id: 'events-interaction',
      name: '事件与交互',
      category: '五、事件与交互',
      desc: '学习 bindtap/catchtap/长按/输入监听/状态切换',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/events-interaction/events-interaction'
    },
    {
      id: 'navigation-demo',
      name: '页面与导航',
      category: '六、页面与导航',
      desc: '覆盖 navigateTo/redirectTo/switchTab/reLaunch/navigateBack 与参数',
      difficulty: '进阶',
      difficultyType: 'advance',
      path: '/pages/navigation-demo/navigation-demo'
    },
    {
      id: 'feedback-demo',
      name: '弹窗与反馈',
      category: '七、弹窗与反馈',
      desc: '练习 Toast/Modal/Loading/ActionSheet 与页面内提示条',
      difficulty: '入门',
      difficultyType: 'entry',
      path: '/pages/feedback-demo/feedback-demo'
    },
    {
      id: 'capability-demo',
      name: '常用能力基础',
      category: '八、常用能力基础',
      desc: '本地缓存、待办 CRUD、主题切换、模拟请求、下拉刷新、触底加载',
      difficulty: '进阶',
      difficultyType: 'advance',
      path: '/pages/capability-demo/capability-demo'
    },
    {
      id: 'component-demo',
      name: '自定义组件基础',
      category: '九、自定义组件基础',
      desc: '学习父传子、子传父、通用卡片与模块列表项',
      difficulty: '基础',
      difficultyType: 'basic',
      path: '/pages/component-demo/component-demo'
    }
  ]
};

module.exports = moduleCatalog;
