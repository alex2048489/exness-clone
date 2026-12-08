(() => {
  const root = document.documentElement;
  const session = document.querySelector('.session');
  const panel = document.querySelector('#header-panel');
  const triggers = [...session.querySelectorAll('[data-header-panel]')];
  const balanceText = session.querySelector('.balance-text');
  const themeTrigger = session.querySelector('[data-header-panel="theme"]');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

  const headerIcons = {
    moon: '<path d="M16.5 13A7.1 7.1 0 0 1 7 3.5 7 7 0 1 0 16.5 13z"/>',
    system: '<circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 0 0 14z" fill="currentColor"/>',
    forward: '<path d="m7.5 5 5 5-5 5"/>',
    logout: '<path d="M9 4H4v12h5m3-3 3-3-3-3M8 10h8"/>',
  };

  const languages = ['English', 'العربية', 'বাংলা', 'Español', 'Français', 'हिन्दी', 'Bahasa Indonesia', '日本語',
    '한국어', 'Português', 'ไทย', 'Tiếng Việt', '简体中文', "Oʻzbek"];
  const modes = [['light', 'Sáng', 'sun'], ['dark', 'Tối', 'moon'], ['system', 'Theo hệ thống mặc định', 'system']];
  const helpGroups = [
    ['Công cụ và Dịch vụ', ['MetaTrader4', 'MetaTrader5', 'Máy tính của nhà giao dịch', 'Bộ chuyển đổi tiền tệ', 'Lịch sử thay đổi giá']],
    ['Giao dịch', ['Các điều khoản hợp đồng', 'Ký quỹ và Đòn bẩy', 'Giờ giao dịch thị trường ngoại hối', 'Cổ tức trên chỉ số']],
    ['Trợ giúp', ['Trung tâm hỗ trợ Exness', 'Cách trở thành đối tác của chúng tôi', 'Đề xuất một tính năng']],
  ];
  const wallets = [
    { label: 'Tài khoản giao dịch', amount: '0.00', id: '900000001', route: 'accounts' },
    { label: 'Ví nạp tiền', amount: '1,250.00', route: 'funding-wallet' },
    { label: 'Ví tiền kỹ thuật số', amount: '0.00', badge: '9', symbol: 'forward' },
    { label: 'Ví đối tác', amount: '0.00', id: '900000008', symbol: 'external' },
    { label: 'Ví đầu tư', amount: '0.00' },
  ];

  function readPreference(key) {
    try { return window.localStorage.getItem('exness-demo-' + key); }
    catch { return null; }
  }

  function savePreference(key, value) {
    try { window.localStorage.setItem('exness-demo-' + key, value); }
    catch { /* Preferences can still apply for this page load. */ }
  }

  const savedTheme = readPreference('theme');
  const savedLanguage = readPreference('language');
  let theme = modes.some(([value]) => value === savedTheme) ? savedTheme : 'light';
  let language = languages.includes(savedLanguage) ? savedLanguage : 'Tiếng Việt';
  let hideBalances = readPreference('hide-balances') === 'true';
  let currentTrigger = null;

  function symbol(name) {
    return headerIcons[name]
      ? '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"'
        + ' stroke-linecap="round" stroke-linejoin="round">' + headerIcons[name] + '</svg>'
      : icon(name);
  }

  function headerRow(label, { graphic, route, ...state } = {}) {
    const content = (graphic ? symbol(graphic) : '') + '<span dir="auto">' + label + '</span>';
    const attrs = Object.entries(state).map(([name, value]) => ' ' + name + '="' + value + '"').join('');
    if (route) return '<a class="header-row" href="#' + route + '"' + attrs + '>' + content + '</a>';
    return '<button type="button" class="header-row"' + attrs + '>' + content + '</button>';
  }

  function previewRow(label, graphic) {
    return headerRow(label, { graphic, 'data-preview': label });
  }

  function showTheme() {
    const dark = theme === 'dark' || (theme === 'system' && systemTheme.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    themeTrigger.innerHTML = symbol(modes.find(([value]) => value === theme)[2]);
    for (const row of panel.querySelectorAll('[data-mode]')) {
      row.setAttribute('aria-pressed', String(row.dataset.mode === theme));
    }
  }

  function showBalances() {
    root.toggleAttribute('data-hide-balances', hideBalances);
    balanceText.innerHTML = '<strong>' + (hideBalances ? '••••' : '1,250.00') + '</strong> USD';
    for (const label of panel.querySelectorAll('[data-wallet-amount]')) {
      label.textContent = hideBalances ? '••••' : label.dataset.walletAmount;
    }
  }

  function walletRow({ label, amount, id, route, badge, symbol: arrow = 'forward' }) {
    const body = '<span><span class="wallet-value"><strong data-wallet-amount="' + amount + '">'
      + (hideBalances ? '••••' : amount) + '</strong> USD</span><span class="wallet-name">' + label
      + (badge ? ' <span class="wallet-badge">' + badge + '</span>' : '') + '</span></span>'
      + (route || label !== 'Ví đầu tư' ? symbol(arrow) : '');
    const entry = route ? '<a class="wallet-entry" href="#' + route + '">' + body + '</a>' :
      label === 'Ví đầu tư' ? '<div class="wallet-entry">' + body + '</div>' :
        '<button type="button" class="wallet-entry" data-preview="' + label + '">' + body + '</button>';
    return '<div class="wallet-item">' + entry + (id
      ? '<div class="wallet-reference">#' + id + ' <button type="button" data-header-copy="' + id
        + '" aria-label="Sao chép mã ' + label + '">' + symbol('copy') + '</button></div>' : '') + '</div>';
  }

  const panelContent = {
    wallet: () => '<div class="wallet-shortcuts">' + [['deposit', 'Nạp tiền'], ['withdrawal', 'Rút tiền'], ['transfer', 'Chuyển tiền']]
      .map(([route, label]) => '<a href="#' + route + '"><span>' + symbol(route) + '</span>' + label + '</a>').join('')
      + '</div><label class="wallet-hide">Ẩn số dư <input type="checkbox" role="switch" id="hide-balances"'
      + (hideBalances ? ' checked' : '') + '></label><div class="wallet-list">' + wallets.map(walletRow).join('')
      + '</div><span class="header-announcement" role="status"></span>',
    theme: () => '<div class="header-caption">Chế độ hiển thị</div>' + modes.map(([value, label, graphic]) =>
      headerRow(label, { graphic, 'data-mode': value, 'aria-pressed': String(theme === value) })).join(''),
    language: () => languages.map(label => headerRow(label, { 'data-language': label, 'aria-pressed': String(language === label) })).join(''),
    help: () => '<div class="help-columns"><div>' + helpGroup(helpGroups[0]) + '</div><div>'
      + helpGroup(helpGroups[1]) + helpGroup(helpGroups[2]) + '</div></div>',
    notifications: () => '<p class="header-notification">Hiện tại bạn không có thông báo mới.</p>',
    apps: () => headerRow('Khu vực Cá nhân', { graphic: 'tiles', route: 'accounts' })
      + previewRow('Thiết bị đầu cuối Exness', 'trade') + previewRow('Quan hệ đối tác', 'people'),
    profile: () => '<div class="header-identity">' + symbol('profile')
      + '<div><strong>N***** D***</strong><span>d***@example.com</span></div></div>'
      + previewRow('Hồ sơ') + previewRow('Điều kiện giao dịch')
      + '<div class="header-session-end">' + previewRow('Đăng xuất', 'logout') + '</div>',
  };

  function helpGroup([title, items]) {
    return '<section><h2 class="header-caption">' + title + '</h2>' + items.map(label => previewRow(label)).join('') + '</section>';
  }

  function positionPanel() {
    const anchor = currentTrigger.getBoundingClientRect();
    const maxLeft = root.clientWidth - panel.offsetWidth - 8;
    const left = Math.max(8, Math.min(anchor.right - panel.offsetWidth, maxLeft));
    panel.style.setProperty('--header-panel-top', anchor.bottom + 'px');
    panel.style.setProperty('--header-panel-left', left + 'px');
    panel.style.setProperty('--header-panel-origin', anchor.right - left + 'px');
  }

  function closePanel(restoreFocus = false) {
    if (!currentTrigger) return;
    const trigger = currentTrigger;
    currentTrigger = null;
    trigger.setAttribute('aria-expanded', 'false');
    panel.inert = true;
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  for (const trigger of triggers) {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', panel.id);
    trigger.addEventListener('click', () => {
      if (currentTrigger === trigger) {
        closePanel(true);
        return;
      }
      closePanel();
      currentTrigger = trigger;
      const kind = trigger.dataset.headerPanel;
      panel.dataset.kind = kind;
      panel.setAttribute('aria-label', trigger.getAttribute('aria-label'));
      panel.innerHTML = panelContent[kind]();
      panel.scrollTop = 0;
      positionPanel();
      panel.inert = false;
      trigger.setAttribute('aria-expanded', 'true');
      panel.focus({ preventScroll: true });
    });
  }

  panel.addEventListener('click', async event => {
    const option = event.target.closest('[data-mode], [data-language], [data-header-copy], [data-preview], a');
    if (!option) return;
    if (option.dataset.headerCopy) {
      const status = panel.querySelector('[role="status"]');
      try {
        await navigator.clipboard.writeText(option.dataset.headerCopy);
        status.textContent = 'Đã sao chép mã';
      } catch {
        status.textContent = 'Không thể sao chép mã';
      }
      return;
    }
    if (option.dataset.mode) {
      theme = option.dataset.mode;
      savePreference('theme', theme);
      showTheme();
    }
    if (option.dataset.language) {
      language = option.dataset.language;
      savePreference('language', language);
    }
    closePanel(!option.hasAttribute('data-preview'));
  });

  panel.addEventListener('change', event => {
    if (event.target.id !== 'hide-balances') return;
    hideBalances = event.target.checked;
    savePreference('hide-balances', String(hideBalances));
    showBalances();
  });

  document.addEventListener('pointerdown', event => {
    if (!panel.contains(event.target) && !session.contains(event.target)) closePanel();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && currentTrigger) {
      event.preventDefault();
      closePanel(true);
    }
  });
  panel.addEventListener('keydown', event => {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    const items = [...panel.querySelectorAll('button, a, input')];
    if (!items.length) return;
    event.preventDefault();
    const index = items.indexOf(document.activeElement);
    let next = event.key === 'ArrowUp' ? Math.max(0, index - 1) : Math.min(items.length - 1, index + 1);
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = items.length - 1;
    items[next].focus();
  });
  document.addEventListener('focusin', event => {
    if (!panel.contains(event.target) && !session.contains(event.target)) closePanel();
  });
  window.addEventListener('hashchange', () => closePanel());
  window.addEventListener('resize', () => { if (currentTrigger) positionPanel(); });
  systemTheme.addEventListener('change', showTheme);
  showTheme();
  showBalances();
})();
