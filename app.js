const sections = [
  {
    label: 'Giao dịch',
    icon: 'trade',
    extra: [['Thiết bị đầu cuối Exness', 'external']],
    pages: [
      ['accounts', 'Tài khoản', 'Tài khoản của tôi', 'Xem số dư và các tài khoản giao dịch mẫu.'],
      ['orderSummary', 'Hiệu suất', 'Hiệu suất', 'Theo dõi kết quả giao dịch theo từng kỳ.'],
      ['ordersHistory', 'Lịch sử lệnh', 'Lịch sử lệnh', 'Tra cứu lệnh đang mở và lệnh đã đóng.'],
    ],
  },
  {
    label: 'Các khoản thanh toán và ví tiền',
    icon: 'wallet',
    extra: [['Ví tiền kỹ thuật số']],
    pages: [
      ['deposit', 'Nạp tiền', 'Nạp tiền', 'Xem các phương thức nạp tiền trong bản demo.'],
      ['withdrawal', 'Rút tiền', 'Rút tiền', 'Xem các phương thức rút tiền trong bản demo.'],
      ['transfer', 'Chuyển tiền', 'Chuyển tiền', 'Xem trước giao diện chuyển tiền giữa các tài khoản mẫu.'],
      ['history', 'Lịch sử giao dịch', 'Lịch sử giao dịch', 'Theo dõi các khoản nạp, rút và chuyển tiền mẫu.'],
      ['funding-wallet', 'Ví nạp tiền', 'Ví nạp tiền', 'Xem số dư và hoạt động của ví mẫu.'],
    ],
  },
];

const icons = {
  menu: '<path d="M3 5h14M3 10h14M3 15h14"/>',
  wallet: '<path d="M14 5V3.5H4A1.5 1.5 0 0 0 2.5 5v10.5A1.5 1.5 0 0 0 4 17h11a1.5 1.5 0 0 0 1.5-1.5V13m0-4V7.5A1.5 1.5 0 0 0 15 6H4m13 3h-4a2 2 0 0 0 0 4h4z"/><path d="M13 11h.01"/>',
  sun: '<circle cx="10" cy="10" r="3.25"/><path d="M10 2v1.4m0 13.2V18m8-8h-1.4M3.4 10H2m13.65-5.65-.98.98m-9.34 9.34-.98.98m11.3 0-.98-.98M5.33 5.33l-.98-.98"/>',
  globe: '<circle cx="10" cy="10" r="7.5"/><ellipse cx="10" cy="10" rx="3.4" ry="7.5"/><path d="M3 7h14M3 13h14"/>',
  help: '<circle cx="10" cy="10" r="7.5"/><path d="M8.3 7.3a1.8 1.8 0 0 1 3.5.55c0 1.3-1.8 1.5-1.8 2.85m0 2.7h.01"/>',
  bell: '<path d="M3 14h14l-2-2.4V8a5 5 0 0 0-10 0v3.6zM8 16a2 2 0 0 0 4 0M10 2v1"/>',
  grid: '<path stroke="none" fill="currentColor" d="M3 3h3v3H3zm5.5 0h3v3h-3zM14 3h3v3h-3zM3 8.5h3v3H3zm5.5 0h3v3h-3zm5.5 0h3v3h-3zM3 14h3v3H3zm5.5 0h3v3h-3zm5.5 0h3v3h-3z"/>',
  profile: '<circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="8" r="2"/><path d="M5.3 15a5.5 5.5 0 0 1 9.4 0"/>',
  trade: '<path d="M6 2.5V6m0 6v5.5m8-15V7m0 7v3.5"/><rect x="4" y="6" width="4" height="6" rx=".8"/><rect x="12" y="7" width="4" height="7" rx=".8"/>',
  insights: '<rect x="3.5" y="3" width="13" height="14" rx="1.5"/><path d="M7 6.5h6m-6 3h3m-3 3h3m3-3v3"/>',
  award: '<circle cx="10" cy="7" r="4.25"/><path d="m6.5 10-3 5 3 .1 1.6 2.6 2-4m3.4-3.7 3 5-3 .1-1.6 2.6-2-4"/>',
  heart: '<path d="M10 16.5 3.6 10a3.7 3.7 0 0 1 5.2-5.3L10 6l1.2-1.3a3.7 3.7 0 0 1 5.2 5.3z"/>',
  people: '<circle cx="7.2" cy="7.6" r="2"/><circle cx="14.1" cy="5.7" r="1.8"/><path d="M3.2 15v-1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v1zm9.3-5.9h1.6a2.7 2.7 0 0 1 2.7 2.7v.8h-3"/>',
  down: '<path d="m5 7.5 5 5 5-5"/>',
  collapse: '<path d="m10 6-4 4 4 4m4-8-4 4 4 4"/>',
  external: '<path d="M9 5H4.5v10.5H15V11m-3-7h4v4m0-4-6 6"/>',
  plus: '<path d="M10 4v12m-6-6h12"/>',
  list: '<path d="M4 6h1m2 0h9M4 10h1m2 0h9M4 14h1m2 0h9"/>',
  tiles: '<rect x="4" y="4" width="4" height="4" rx=".6"/><rect x="12" y="4" width="4" height="4" rx=".6"/><rect x="4" y="12" width="4" height="4" rx=".6"/><rect x="12" y="12" width="4" height="4" rx=".6"/>',
  sort: '<path d="M4 6h9M4 10h6m-6 4h3m9 2V6m-2 2 2-2 2 2"/>',
  sortOld: '<path d="M4 6h9M4 10h6m-6 4h3m9-8v10m-2-2 2 2 2-2"/>',
  sortMargin: '<path d="M5 3v14m-2-2 2 2 2-2m7-12c-3 0-3 4 0 4s3-4 0-4zm-2 7h4l-3 4m-.5 2h3"/>',
  sortName: '<path d="m3 13 2.5-6L8 13M4 11h3m5-4h5l-5 6h5M9 10h1"/>',
  calendar: '<rect x="3" y="4.5" width="14" height="12" rx="2"/><path d="M6.5 3v3m7-3v3M3 8.5h14m-8 4h2"/>',
  deposit: '<circle cx="10" cy="10" r="7.5"/><path d="M10 6v8m-3-3 3 3 3-3"/>',
  withdrawal: '<circle cx="10" cy="10" r="7.5"/><path d="m7 13 6-6M8.5 7H13v4.5"/>',
  transfer: '<path d="M4 6h12m-3-3 3 3-3 3m3 5H4m3-3-3 3 3 3"/>',
  more: '<circle cx="10" cy="4" r="1"/><circle cx="10" cy="10" r="1"/><circle cx="10" cy="16" r="1"/>',
  copy: '<rect x="7" y="7" width="9" height="10" rx="1.5"/><path d="M13 4H5a1 1 0 0 0-1 1v9"/>',
  restore: '<path d="M3 10a7 7 0 1 1 2 5m-2-9v4h4m3-4v4l3 2"/>',
};

function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"'
    + ' stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
}

const accounts = [
  { name: 'Tài khoản chính', type: 'Standard · MT5', balance: 850 },
  { name: 'Tài khoản phụ', type: 'Pro · MT5', balance: 400 },
];
const orders = [
  ['20/11/2026', 'EUR/USD', 'Mua', '0,10', 'Đang mở'],
  ['19/11/2026', 'GBP/USD', 'Bán', '0,05', 'Đã đóng'],
  ['18/11/2026', 'XAU/USD', 'Mua', '0,02', 'Đã đóng'],
];
const transactions = [
  ['20/11/2026', 'Nạp tiền', 'Ví mẫu', '+500,00 USD', 'Hoàn tất'],
  ['19/11/2026', 'Chuyển tiền', 'Tài khoản chính', '250,00 USD', 'Hoàn tất'],
  ['17/11/2026', 'Rút tiền', 'Tài khoản phụ', '−50,00 USD', 'Hoàn tất'],
];

const main = document.querySelector('main');
const nav = document.querySelector('nav');
const sidebar = document.querySelector('aside');
const menu = document.querySelector('#menu');
const collapse = document.querySelector('#collapse');
const app = document.querySelector('.app');
const preview = document.querySelector('#preview');
let activeSelect = null;
const routes = Object.fromEntries(sections.flatMap(section =>
  section.pages.map(page => [page[0], page])
));

function previewItem(label, endIcon) {
  return '<button type="button" class="nav-item" data-preview="' + label + '"><span class="nav-label">'
    + label + '</span>' + (endIcon ? icon(endIcon) : '') + '</button>';
}

function navGroup(label, name, items, open = false) {
  const id = 'nav-' + name;
  return '<section class="nav-group"><button type="button" class="nav-heading" title="' + label + '" aria-controls="'
    + id + '" aria-expanded="' + open + '">' + icon(name) + '<span class="nav-label">' + label
    + '</span><span class="chevron">' + icon('down') + '</span></button><div class="nav-collapse" id="' + id + '"'
    + (open ? '' : ' inert') + '><div class="nav-children">' + items + '</div></div></section>';
}

function setGroupExpanded(button, open) {
  button.setAttribute('aria-expanded', String(open));
  document.getElementById(button.getAttribute('aria-controls')).inert = !open;
}

nav.innerHTML = sections.map(({ label, icon: name, pages, extra }) =>
  navGroup(label, name, pages.map(([id, name]) =>
    '<a class="nav-item" href="#' + id + '"><span class="nav-label">' + name + '</span>'
    + (id === 'transfer' ? '<span class="new-label">New</span>' : '') + '</a>'
  ).join('') + extra.map(([name, endIcon]) => previewItem(name, endIcon)).join(''), true)
).join('')
  + navGroup('Thông tin chuyên sâu', 'insights', ['Tín hiệu giao dịch', 'Tin tức', 'Lịch kinh tế'].map(name => previewItem(name)).join(''))
  + navGroup('Quyền lợi Exness', 'award',
    ['Điều kiện giao dịch', 'Tiết kiệm', 'Máy chủ riêng ảo'].map(name => previewItem(name)).join(''), true)
  + '<button type="button" class="nav-heading" data-preview="Trung tâm Hỗ trợ Khách hàng">'
  + icon('heart') + '<span class="nav-label">Trung tâm Hỗ trợ Khách hàng</span></button>'
  + navGroup('Hồ sơ', 'profile', previewItem('Cài đặt hồ sơ'));

for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML = icon(element.dataset.icon);
}

function link(route, label, primary = false) {
  return '<a class="' + (primary ? 'primary' : 'quiet') + '" href="#' + route + '">' + label + '</a>';
}

function options(labels) {
  return labels.map(label => '<option>' + label + '</option>').join('');
}

function mountExchangeSelect(select, leadingIcons = []) {
  const wrapper = select.closest('.exchange-select');
  const name = select.getAttribute('aria-label');
  const choices = [...select.options];
  const panelId = select.id + '-options';
  wrapper.insertAdjacentHTML('beforeend',
    '<button type="button" class="exchange-select-trigger" role="combobox" aria-haspopup="listbox"'
    + ' aria-expanded="false" aria-label="' + name + '" aria-controls="' + panelId + '">'
    + '<span class="select-leading" aria-hidden="true"></span><span class="select-value"></span>'
    + '<span class="select-chevron">' + icon('down') + '</span></button>'
    + '<div class="exchange-select-panel" id="' + panelId + '" role="listbox" aria-label="' + name + '" inert></div>');
  select.hidden = true;
  const trigger = wrapper.querySelector('button');
  const panel = wrapper.querySelector('.exchange-select-panel');
  let focused = select.selectedIndex;
  let typing = '';
  let keyTime = 0;

  for (const child of select.children) {
    const isGroup = child.tagName === 'OPTGROUP';
    const container = isGroup ? document.createElement('div') : panel;
    if (isGroup) {
      container.setAttribute('role', 'group');
      container.setAttribute('aria-label', child.label);
      const heading = document.createElement('div');
      heading.className = 'select-group-label';
      heading.setAttribute('aria-hidden', 'true');
      heading.textContent = child.label;
      container.append(heading);
      panel.append(container);
    }
    for (const option of isGroup ? child.children : [child]) {
      const index = option.index;
      const row = document.createElement('div');
      row.className = 'exchange-select-option';
      row.id = panelId + '-' + index;
      row.dataset.index = index;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', 'false');
      const optionText = document.createElement('span');
      optionText.textContent = option.textContent;
      if (leadingIcons[index] && wrapper.classList.contains('account-sort')) {
        row.insertAdjacentHTML('afterbegin', icon(leadingIcons[index]));
      }
      if (option.dataset.platform) {
        row.classList.add('select-account-option');
        const details = document.createElement('span');
        details.className = 'select-account-details';
        const platform = document.createElement('span');
        platform.className = 'select-account-platform';
        platform.textContent = option.dataset.platform;
        details.append(platform, ' ' + option.dataset.description);
        optionText.append(details);
      }
      row.append(optionText);
      container.append(row);
    }
  }

  const rows = [...panel.querySelectorAll('[role="option"]')];
  function updateValue() {
    const index = select.selectedIndex;
    trigger.querySelector('.select-value').textContent = choices[index].textContent;
    const leading = leadingIcons[index] || leadingIcons[0];
    trigger.querySelector('.select-leading').innerHTML = leading ? icon(leading) : '';
    rows.forEach((row, position) => row.setAttribute('aria-selected', String(position === index)));
  }

  function highlight(index, keyboard = false) {
    rows[focused]?.removeAttribute('data-focus');
    focused = index;
    trigger.setAttribute('aria-activedescendant', rows[index].id);
    if (keyboard) rows[index].setAttribute('data-focus', '');
    const rowTop = rows[index].getBoundingClientRect().top - panel.getBoundingClientRect().top;
    if (rowTop < 0) panel.scrollTop += rowTop;
    else if (rowTop + rows[index].offsetHeight > panel.clientHeight) {
      panel.scrollTop += rowTop + rows[index].offsetHeight - panel.clientHeight;
    }
  }

  function close() {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-activedescendant');
    panel.inert = true;
    activeSelect = null;
    typing = '';
  }

  function open(keyboard = false) {
    activeSelect?.close();
    const bounds = trigger.getBoundingClientRect();
    const below = window.innerHeight - bounds.bottom - 16;
    const above = bounds.top - 16;
    const desiredHeight = Math.min(400, panel.scrollHeight);
    const dropUp = below < desiredHeight && above > below;
    panel.classList.toggle('drop-up', dropUp);
    panel.style.maxHeight = Math.max(56, Math.min(400, dropUp ? above : below)) + 'px';
    const height = panel.offsetHeight / 36;
    const duration = Math.round((4 + 15 * height ** .25 + height / 5) * 10);
    panel.style.setProperty('--select-fade-time', duration + 'ms');
    panel.style.setProperty('--select-scale-time', Math.round(duration * 2 / 3) + 'ms');
    panel.style.setProperty('--select-scale-delay', Math.round(duration / 3) + 'ms');
    panel.inert = false;
    trigger.setAttribute('aria-expanded', 'true');
    highlight(select.selectedIndex, keyboard);
    activeSelect = { wrapper, close };
  }

  function commit(index) {
    close();
    if (index === select.selectedIndex) return;
    select.selectedIndex = index;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  trigger.addEventListener('click', event => {
    if (panel.inert) open(event.detail === 0);
    else close();
  });
  trigger.addEventListener('blur', () => {
    if (!panel.inert) close();
  });
  trigger.addEventListener('keydown', event => {
    const key = event.key;
    if (key === 'Escape' && !panel.inert) {
      event.preventDefault();
      close();
    } else if ((key === 'Enter' || key === ' ') && !panel.inert) {
      event.preventDefault();
      commit(focused);
    } else if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
      event.preventDefault();
      if (panel.inert) {
        open(true);
        if (key === 'ArrowDown' || key === 'ArrowUp') return;
      }
      const step = key === 'ArrowDown' ? 1 : -1;
      const next = key === 'Home' ? 0 : key === 'End' ? rows.length - 1 : (focused + step + rows.length) % rows.length;
      highlight(next, true);
    } else if (!panel.inert && key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const time = Date.now();
      typing = (time - keyTime < 500 ? typing : '') + key.toLocaleLowerCase('vi');
      keyTime = time;
      const index = choices.findIndex(option => option.textContent.toLocaleLowerCase('vi').startsWith(typing));
      if (index >= 0) highlight(index, true);
    }
  });
  panel.addEventListener('mousedown', event => {
    if (event.target.closest('[role="option"]')) event.preventDefault();
  });
  panel.addEventListener('click', event => {
    const row = event.target.closest('[role="option"]');
    if (row) commit(Number(row.dataset.index));
  });
  select.addEventListener('change', updateValue);
  updateValue();
}

document.addEventListener('pointerdown', event => {
  if (activeSelect && !activeSelect.wrapper.contains(event.target)) activeSelect.close();
});

function formatAmount(value) {
  return value.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' USD';
}

function table(headers, rows) {
  return '<div class="panel table" tabindex="0" role="region" aria-label="Bảng dữ liệu mẫu"><table><thead><tr>'
    + headers.map(header => '<th scope="col">' + header + '</th>').join('')
    + '</tr></thead><tbody>'
    + rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('')
    + '</tbody></table></div>';
}

function hero(label, amount, actions) {
  return '<section class="hero"><div><p>' + label + '</p><strong class="amount">' + amount
    + '</strong></div><div class="actions">' + actions + '</div></section>';
}

function accountPage() {
  main.innerHTML = '<div class="account-heading"><h1>Tài khoản của tôi</h1>'
    + '<button class="exchange-button" data-preview="Tạo tài khoản">' + icon('plus') + 'Tạo tài khoản</button></div>'
    + '<div class="account-tools"><div class="exchange-tabs" aria-label="Loại tài khoản">'
    + '<button id="live" aria-pressed="true">Thực</button><button id="demo" aria-pressed="false">Thử nghiệm</button></div>'
    + '<div class="account-view-tools"><div class="exchange-select account-sort">'
    + '<select aria-label="Sắp xếp tài khoản" id="sort">' + options(['Mới nhất', 'Cũ nhất', 'Tiền ký quỹ khả dụng', 'Tên'])
    + '</select></div><div class="exchange-tabs icon-tabs" aria-label="Kiểu hiển thị">'
    + '<button id="list-view" aria-label="Dạng danh sách" aria-pressed="false">' + icon('list') + '</button>'
    + '<button id="grid-view" aria-label="Dạng lưới" aria-pressed="true">' + icon('tiles') + '</button></div></div></div>'
    + '<div class="account-grid" id="account-cards"></div><section class="account-archive" id="archived">'
    + '<header><h2>Tài khoản đã lưu</h2><button id="archive-toggle" class="exchange-button" aria-expanded="true" aria-controls="archive-cards">'
    + '<span>Ẩn tài khoản</span>' + icon('down') + '</button></header><div class="account-grid" id="archive-cards"></div></section>';
  const [live, demo, sort, list, grid, cards, archived, archiveCards, archiveToggle] =
    ['live', 'demo', 'sort', 'list-view', 'grid-view', 'account-cards', 'archived', 'archive-cards', 'archive-toggle']
      .map(id => document.getElementById(id));
  mountExchangeSelect(sort, ['sort', 'sortOld', 'sortMargin', 'sortName']);
  let showDemo = false;
  let listView = false;

  const demoAccounts = [{ name: 'Tài khoản thử nghiệm', id: '900000003', platform: 'MT5', type: 'Standard', balance: '10,000' }];
  const realAccounts = [{ name: 'Tài khoản chính', id: '900000001', platform: 'MT5', type: 'Standard', balance: '0' }];
  const savedAccounts = [
    { name: 'Standard', id: '900000002', platform: 'MT5', type: 'Standard', date: '06 Th11 2026 lúc 18:00 (UTC+7)' },
    { name: 'Pro', id: '900000004', platform: 'MT5', type: 'Pro', date: '05 Th11 2026 lúc 18:00 (UTC+7)' },
  ];

  function identity({ id, platform, type, name }) {
    return '<div class="account-identity"><span class="tag">' + platform + '</span><span class="tag">' + type
      + '</span><span class="account-name"><strong># ' + id + '</strong> ' + name + '</span></div>';
  }

  function action(label, name, route, primary = false) {
    const attrs = ' class="account-action' + (primary ? ' trade-action' : '') + '"';
    const content = '<span class="action-icon">' + icon(name) + '</span><span>' + label + '</span>';
    return route ? '<a' + attrs + ' href="#' + route + '">' + content + '</a>'
      : '<button type="button"' + attrs + ' data-preview="' + label + '">' + content + '</button>';
  }

  function updateCards() {
    const entries = showDemo ? demoAccounts : realAccounts;
    const saved = [...savedAccounts];
    if (sort.selectedIndex === 1) saved.reverse();
    if (sort.selectedIndex === 3) saved.sort((first, second) => first.name.localeCompare(second.name, 'vi'));
    cards.innerHTML = entries.map(account => '<article class="account-card">' + identity(account)
      + (listView ? '<button class="account-expand" aria-expanded="false" aria-controls="account-detail-' + account.id
        + '" aria-label="Chi tiết tài khoản">' + icon('down') + '</button>' : '')
      + '<div class="account-main"><div class="account-balance"><strong>' + account.balance + '</strong><span>.00 USD</span></div>'
      + '<div class="account-actions">' + action('Giao dịch', 'trade', null, true) + action('Nạp tiền', 'deposit', 'deposit')
      + action('Rút tiền', 'withdrawal', 'withdrawal') + action('Chuyển tiền', 'transfer', 'transfer') + action('Hơn nữa', 'more') + '</div></div>'
      + '<div class="account-details" id="account-detail-' + account.id + '"' + (listView ? ' hidden' : '') + '><dl class="account-stats">'
      + [['Lời/Lỗ dao động', '0.00 USD'], ['Vốn luân chuyển', '0.00 USD'], ['Tiền ký quỹ khả dụng', '0.00 USD'], ['Đòn bẩy tối đa', '1:2000']]
        .map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('')
      + '</dl><dl class="account-info"><div><dt>Máy chủ</dt><dd>Exness-MT5' + (showDemo ? 'Demo' : 'Real')
      + '<button class="account-copy" data-copy="' + (showDemo ? 'Exness-MT5Demo' : 'Exness-MT5Real') + '" aria-label="Sao chép máy chủ">' + icon('copy')
      + '</button></dd></div><div><dt>Đăng nhập MT5</dt><dd>' + account.id + '<button class="account-copy" data-copy="' + account.id
      + '" aria-label="Sao chép số tài khoản">' + icon('copy') + '</button></dd></div></dl>'
      + '<button class="exchange-button password-preview" data-preview="Đổi mật khẩu giao dịch">Đổi mật khẩu giao dịch</button></div></article>').join('');
    archiveCards.innerHTML = saved.map(account => '<article class="account-card">' + identity(account)
      + '<div class="archive-status"><strong>Số dư hiện không khả dụng</strong><span class="muted">Tài khoản này đã được tự động lưu trữ vào '
      + account.date + '</span><div class="archive-actions"><button class="exchange-button" data-preview="Khôi phục">'
      + icon('restore') + 'Khôi phục</button><button class="exchange-button" data-preview="Quản lý sao kê">'
      + icon('deposit') + 'Quản lý sao kê</button></div></div></article>').join('');
    archived.hidden = showDemo;
  }

  for (const button of [live, demo]) {
    button.addEventListener('click', () => {
      showDemo = button === demo;
      live.setAttribute('aria-pressed', String(!showDemo));
      demo.setAttribute('aria-pressed', String(showDemo));
      updateCards();
    });
  }
  sort.addEventListener('change', updateCards);
  for (const button of [list, grid]) {
    button.addEventListener('click', () => {
      listView = button === list;
      list.setAttribute('aria-pressed', String(listView));
      grid.setAttribute('aria-pressed', String(!listView));
      main.classList.toggle('account-list-view', listView);
      updateCards();
    });
  }
  cards.addEventListener('click', async event => {
    const copy = event.target.closest('[data-copy]');
    if (copy && navigator.clipboard) {
      await navigator.clipboard.writeText(copy.dataset.copy).catch(() => {});
    }
    const button = event.target.closest('.account-expand');
    if (!button) return;
    const content = document.getElementById(button.getAttribute('aria-controls'));
    content.hidden = !content.hidden;
    button.setAttribute('aria-expanded', String(!content.hidden));
  });
  archiveToggle.addEventListener('click', () => {
    archiveCards.hidden = !archiveCards.hidden;
    archiveToggle.setAttribute('aria-expanded', String(!archiveCards.hidden));
    archiveToggle.querySelector('span').textContent = archiveCards.hidden ? 'Hiện tài khoản' : 'Ẩn tài khoản';
  });
  updateCards();
}

function performancePage() {
  const metrics = [
    { label: 'Lợi nhuận ròng', value: '0.00 USD', breakdown: [['Lãi', '0 USD'], ['Lỗ', '0 USD'], ['Chi phí giao dịch', '0 USD'], ['Lãi/Lỗ thả nổi', '0 USD']], legend: ['Lãi', 'Lỗ'] },
    { label: 'Lệnh đóng', value: '0', breakdown: [['Có lợi nhuận', '0'], ['Không lợi nhuận', '0']], legend: ['Có lợi nhuận', 'Không lợi nhuận'] },
    { label: 'Khối lượng giao dịch', value: '0.00 USD', breakdown: [['Thời gian giao dịch', '0 USD']], legend: [] },
    { label: 'Vốn luân chuyển', value: '0.00 USD', breakdown: [['Hiện tại', '0 USD']], legend: [] },
  ];
  const periods = [7, 30, 90, 365];
  main.innerHTML = '<h1>Tóm tắt</h1><div class="performance-filters"><div class="performance-account-field"><span>Tài khoản</span>'
    + '<div class="exchange-select"><select id="performance-account" aria-label="Tài khoản">'
    + '<option>Tất cả tài khoản</option><optgroup label="Tài khoản đang hoạt động">'
    + '<option data-platform="MT5" data-description="Standard #900000001">Tài khoản chính</option></optgroup>'
    + '<optgroup label="Tài khoản đã lưu trữ"><option data-platform="MT5" data-description="Standard #900000002">Standard</option>'
    + '<option data-platform="MT5" data-description="Pro #900000004">Pro</option></optgroup>'
    + '</select></div></div><div class="exchange-select period-select">'
    + '<select id="period" aria-label="Khoảng thời gian">' + options(periods.map(days => days + ' ngày qua'))
    + '</select></div></div><div class="performance-metrics">'
    + metrics.map(metric => '<section><div class="metric-label">' + metric.label + ' ' + icon('help') + '</div><strong>'
      + metric.value + '</strong><dl>' + metric.breakdown.map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value
        + '</dd>' + (label === 'Chi phí giao dịch' || label === 'Lãi/Lỗ thả nổi' ? icon('help') : '') + '</div>').join('')
      + '</dl></section>').join('')
    + '</div><section class="performance-charts"><h2>Biểu đồ</h2><div class="exchange-tabs" aria-label="Chỉ số biểu đồ">'
    + metrics.map((metric, index) => '<button aria-pressed="' + (index === 0) + '">' + metric.label + '</button>').join('')
    + '</div><div id="chart"></div><p class="chart-note muted">Xin lưu ý rằng chỉ các lệnh giao dịch đã đóng được tính vào phần thống kê. '
    + 'Để biết số liệu thống kê theo thời gian thực, hãy kiểm tra <button type="button" data-preview="Thiết bị đầu cuối">Thiết bị đầu cuối</button>.</p></section>';
  const period = document.getElementById('period');
  const chart = document.getElementById('chart');
  const tabs = [...main.querySelectorAll('.performance-charts .exchange-tabs button')];
  let selected = 0;
  period.selectedIndex = periods.length - 1;
  mountExchangeSelect(period, ['calendar']);
  const accountSelect = document.getElementById('performance-account');
  mountExchangeSelect(accountSelect);

  function dateLabels(days) {
    const now = new Date();
    if (days === 365) {
      return Array.from({ length: 13 }, (_, index) => {
        const date = new Date(now.getFullYear(), now.getMonth() - 12 + index, 1);
        return 'Tháng ' + (date.getMonth() + 1);
      });
    }
    const count = days === 7 ? 7 : (days === 30 ? 10 : 13);
    return Array.from({ length: count }, (_, index) => {
      const elapsed = Math.round((count - 1 - index) * (days - 1) / (count - 1));
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - elapsed);
      return date.getDate() + ' thg ' + (date.getMonth() + 1);
    });
  }

  function update() {
    const metric = metrics[selected];
    const labels = dateLabels(periods[period.selectedIndex]);
    const tooltipValue = selected === 1 ? '0' : '0 USD';
    const tooltipLines = metric.legend.length
      ? metric.legend.map(label => '<span>' + label + ' ' + tooltipValue + '</span>').join('')
      : '<span>' + tooltipValue + '</span>';
    chart.innerHTML = '<div class="chart-frame' + (selected === 3 ? ' line-chart' : '')
      + (metric.legend.length ? '' : ' chart-without-legend') + '" aria-label="Biểu đồ '
      + metric.label + '"><div class="chart-grid" aria-hidden="true">'
      + [4, 3, 2, 1, 0].map(tick => '<div><span>' + tick + '</span></div>').join('')
      + '</div><div class="chart-columns" style="--columns:' + labels.length + '">'
      + labels.map(label => '<div class="chart-column" tabindex="0" aria-label="' + label + ', ' + metric.value
        + '"><span class="chart-tick">' + label + '</span><span class="chart-tooltip" aria-hidden="true"><strong>' + label
        + '</strong>' + tooltipLines + '</span></div>').join('')
      + '</div></div>' + (metric.legend.length ? '<div class="chart-legend">' + metric.legend.map((label, index) =>
        '<span><i class="series-' + index + '"></i>' + label + '</span>').join('') + '</div>' : '');
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      tabs[selected].setAttribute('aria-pressed', 'false');
      selected = index;
      tab.setAttribute('aria-pressed', 'true');
      update();
    });
  }
  period.addEventListener('change', update);
  accountSelect.addEventListener('change', update);
  update();
}

function historyPage(isOrderHistory) {
  const rows = isOrderHistory ? orders : transactions;
  const filters = isOrderHistory ? ['Tất cả', 'Đang mở', 'Đã đóng'] : ['Tất cả', 'Nạp tiền', 'Rút tiền', 'Chuyển tiền'];
  const headers = isOrderHistory ? ['Ngày', 'Công cụ', 'Loại lệnh', 'Khối lượng', 'Trạng thái'] :
    ['Ngày', 'Loại giao dịch', 'Tài khoản', 'Số tiền', 'Trạng thái'];
  main.insertAdjacentHTML('beforeend',
    '<div class="filters"><label>' + (isOrderHistory ? 'Trạng thái' : 'Loại giao dịch') +
    '<select id="history-filter">' + options(filters) + '</select></label></div><div id="records"></div>');
  const filter = document.querySelector('#history-filter');
  function update() {
    const matchingRows = filter.selectedIndex === 0 ? rows : rows.filter(row => row[isOrderHistory ? 4 : 1] === filter.value);
    document.querySelector('#records').innerHTML = table(headers, matchingRows);
  }
  filter.addEventListener('change', update);
  update();
}

function paymentPage(route) {
  const transfer = route === 'transfer';
  const deposit = route === 'deposit';
  const methods = deposit ? ['Chuyển khoản ngân hàng mẫu', 'Thẻ mẫu', 'Ví điện tử mẫu'] :
    ['Chuyển khoản ngân hàng mẫu', 'Ví điện tử mẫu'];
  const sources = ['Ví mẫu', ...accounts.map(account => account.name)];
  const fields = transfer
    ? '<label>Từ tài khoản<select id="from">' + options(sources) + '</select></label>' +
      '<label>Đến tài khoản<select id="to"></select></label>'
    : '<label>Phương thức<select>' + options(methods) + '</select></label>' +
      '<label>' + (deposit ? 'Nạp vào' : 'Rút từ') + '<select>' + options(sources) + '</select></label>';
  main.insertAdjacentHTML('beforeend', '<form class="panel"><h2>Thông tin mô phỏng</h2><div class="form-grid">' + fields +
    '<label>Số tiền (USD)<input type="number" min="0.01" step="0.01" required placeholder="0,00"></label></div>' +
    '<button class="primary" type="submit">Xem trước</button><p class="notice muted" role="status"></p></form>');
  const form = main.querySelector('form');
  if (transfer) {
    const from = form.querySelector('#from');
    const to = form.querySelector('#to');
    function updateDestinations() {
      to.innerHTML = options(sources.filter(source => source !== from.value));
    }
    from.addEventListener('change', updateDestinations);
    updateDestinations();
  }
  form.addEventListener('input', () => { form.querySelector('.notice').textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const amount = formatAmount(form.querySelector('input').valueAsNumber);
    form.querySelector('.notice').textContent = 'Số tiền xem trước ' + amount + '. Đây là giao dịch mô phỏng.';
  });
}

function walletPage() {
  main.insertAdjacentHTML('beforeend', hero('Số dư ví mẫu', '1.250,00 USD',
    link('deposit', 'Nạp tiền') + link('withdrawal', 'Rút tiền') + link('transfer', 'Chuyển tiền')) +
    '<h2>Hoạt động của ví</h2>' + table(['Ngày', 'Loại giao dịch', 'Tài khoản', 'Số tiền', 'Trạng thái'],
      transactions.filter(row => row[2] === 'Ví mẫu')) + '<p class="notice">' + link('history', 'Xem lịch sử giao dịch') + '</p>');
}

const renderers = {
  accounts: accountPage,
  orderSummary: performancePage,
  ordersHistory: () => historyPage(true),
  deposit: () => paymentPage('deposit'),
  withdrawal: () => paymentPage('withdrawal'),
  transfer: () => paymentPage('transfer'),
  history: () => historyPage(false),
  'funding-wallet': walletPage,
};

function closeMenu() {
  sidebar.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

function render() {
  const requested = location.hash.slice(1);
  if (requested === 'content') return;
  activeSelect?.close();
  const route = Object.hasOwn(routes, requested) ? requested : 'accounts';
  const [, , title, description] = routes[route];
  main.classList.remove('account-list-view');
  document.title = title + ' · Exness (mô phỏng)';
  main.dataset.page = route;
  for (const item of nav.querySelectorAll('a')) {
    if (item.hash === '#' + route) {
      item.setAttribute('aria-current', 'page');
      setGroupExpanded(item.closest('.nav-group').querySelector('button'), true);
    } else {
      item.removeAttribute('aria-current');
    }
  }
  main.innerHTML = route === 'accounts' || route === 'orderSummary' ? ''
    : '<div class="page-title"><div><h1>' + title + '</h1><p class="muted">' + description + '</p></div></div>';
  renderers[route]();
  closeMenu();
}

function setCollapsed(collapsed) {
  app.classList.toggle('sidebar-collapsed', collapsed);
  collapse.setAttribute('aria-expanded', String(!collapsed));
  collapse.setAttribute('aria-label', collapsed ? 'Mở rộng menu' : 'Thu gọn menu');
}
menu.addEventListener('click', () => {
  setCollapsed(false);
  menu.setAttribute('aria-expanded', String(sidebar.classList.toggle('open')));
});
collapse.addEventListener('click', () => setCollapsed(!app.classList.contains('sidebar-collapsed')));
nav.addEventListener('click', event => {
  const group = event.target.closest('.nav-group > button');
  if (group) {
    const shouldOpen = app.classList.contains('sidebar-collapsed') || group.getAttribute('aria-expanded') === 'false';
    setCollapsed(false);
    setGroupExpanded(group, shouldOpen);
  }
  if (event.target.closest('a')) {
    closeMenu();
    main.focus({ preventScroll: true });
  }
});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-preview]');
  if (button) {
    preview.querySelector('h2').textContent = button.dataset.preview;
    preview.showModal();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', render);
render();
