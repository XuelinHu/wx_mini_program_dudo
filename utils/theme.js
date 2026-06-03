function getThemeConfig(theme) {
  if (theme === 'dark') {
    return {
      pageBg: '#0f172a',
      cardBg: '#1e293b',
      textColor: '#f8fafc'
    };
  }

  return {
    pageBg: '#f5f7fb',
    cardBg: '#ffffff',
    textColor: '#1f2937'
  };
}

module.exports = {
  getThemeConfig
};
