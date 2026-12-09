(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const languageButton = document.getElementById('language-toggle');
  const colorMeta = document.querySelector('meta[name="theme-color"]');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const persist = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };

  function updateLabels() {
    const zh = root.dataset.lang === 'zh';
    const dark = root.dataset.theme === 'dark';
    const themeLabel = zh ? (dark ? '切换到日间模式' : '切换到夜间模式') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.setAttribute('aria-label', themeLabel);
    themeButton.title = themeLabel;
    languageButton.textContent = zh ? 'EN' : '中文';
    languageButton.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
  }
  function applyTheme(preference) {
    root.dataset.themePreference = preference;
    root.dataset.theme = preference === 'system' ? (systemTheme.matches ? 'dark' : 'light') : preference;
    colorMeta.content = root.dataset.theme === 'dark' ? '#16191d' : '#ffffff';
    updateLabels();
  }
  function applyLanguage(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    updateLabels();
  }

  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    persist('jw-theme', theme);
  });
  languageButton.addEventListener('click', () => {
    const lang = root.dataset.lang === 'zh' ? 'en' : 'zh';
    applyLanguage(lang);
    persist('jw-language', lang);
  });
  const onSystemThemeChange = () => { if (root.dataset.themePreference === 'system') applyTheme('system'); };
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', onSystemThemeChange);
  else if (systemTheme.addListener) systemTheme.addListener(onSystemThemeChange);
  applyTheme(root.dataset.themePreference || 'system');
  applyLanguage(root.dataset.lang || 'en');
})();
