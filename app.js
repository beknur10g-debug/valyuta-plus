(() => {
  'use strict';

  const FLAGS = {
    RUB: `<svg viewBox="0 0 36 24"><rect width="36" height="8" fill="#ffffff"/><rect y="8" width="36" height="8" fill="#0039a6"/><rect y="16" width="36" height="8" fill="#d52b1e"/></svg>`,
    USD: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#ffffff"/><g fill="#b22234"><rect width="36" height="1.85"/><rect y="3.7" width="36" height="1.85"/><rect y="7.4" width="36" height="1.85"/><rect y="11.1" width="36" height="1.85"/><rect y="14.8" width="36" height="1.85"/><rect y="18.5" width="36" height="1.85"/><rect y="22.15" width="36" height="1.85"/></g><rect width="15" height="12.95" fill="#3c3b6e"/><g fill="#ffffff"><circle cx="3" cy="2.6" r="0.8"/><circle cx="7.5" cy="2.6" r="0.8"/><circle cx="12" cy="2.6" r="0.8"/><circle cx="5.2" cy="5.2" r="0.8"/><circle cx="9.8" cy="5.2" r="0.8"/><circle cx="3" cy="7.8" r="0.8"/><circle cx="7.5" cy="7.8" r="0.8"/><circle cx="12" cy="7.8" r="0.8"/><circle cx="5.2" cy="10.4" r="0.8"/><circle cx="9.8" cy="10.4" r="0.8"/></g></svg>`,
    EUR: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#003399"/><g fill="#ffcc00"><circle cx="18" cy="5" r="1"/><circle cx="21.5" cy="5.9" r="1"/><circle cx="24.1" cy="8.5" r="1"/><circle cx="25" cy="12" r="1"/><circle cx="24.1" cy="15.5" r="1"/><circle cx="21.5" cy="18.1" r="1"/><circle cx="18" cy="19" r="1"/><circle cx="14.5" cy="18.1" r="1"/><circle cx="11.9" cy="15.5" r="1"/><circle cx="11" cy="12" r="1"/><circle cx="11.9" cy="8.5" r="1"/><circle cx="14.5" cy="5.9" r="1"/></g></svg>`,
    CNY: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#de2910"/><polygon points="6.5,3 7.5,6.2 10.8,6.2 8.1,8.1 9.1,11.3 6.5,9.4 3.9,11.3 4.9,8.1 2.2,6.2 5.5,6.2" fill="#ffde00"/><g fill="#ffde00"><circle cx="12.5" cy="3.2" r="1"/><circle cx="14.5" cy="5.5" r="1"/><circle cx="14.5" cy="8.6" r="1"/><circle cx="12.5" cy="10.8" r="1"/></g></svg>`,
    KZT: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#00afca"/><rect x="2.2" y="2" width="2.2" height="20" fill="#fec50c" rx="1"/><circle cx="19.5" cy="11" r="4.2" fill="#fec50c"/><path d="M12.5 16.5c2.5 2 11.5 2 14 0-3 1-11 1-14 0z" fill="#fec50c"/></svg>`,
    UZS: `<svg viewBox="0 0 36 24"><rect width="36" height="7.5" fill="#0099b5"/><rect y="7.5" width="36" height="1" fill="#ce1126"/><rect y="8.5" width="36" height="7" fill="#ffffff"/><rect y="15.5" width="36" height="1" fill="#ce1126"/><rect y="16.5" width="36" height="7.5" fill="#1eb53a"/><circle cx="6.2" cy="3.8" r="2.3" fill="#ffffff"/><circle cx="7.1" cy="3.8" r="1.9" fill="#0099b5"/><g fill="#ffffff"><circle cx="11" cy="2.6" r="0.65"/><circle cx="13.5" cy="2.6" r="0.65"/><circle cx="11" cy="4.9" r="0.65"/><circle cx="13.5" cy="4.9" r="0.65"/><circle cx="16" cy="4.9" r="0.65"/></g></svg>`,
    KGS: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#e8112d"/><circle cx="18" cy="12" r="5.4" fill="#ffef00"/><circle cx="18" cy="12" r="3.6" fill="#e8112d"/><path d="M15.2 10.2c1.8 1 3.8 2.6 5.6 3.6M20.8 10.2c-1.8 1-3.8 2.6-5.6 3.6" stroke="#ffef00" stroke-width="0.9" fill="none"/></svg>`,
    JPY: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#ffffff"/><circle cx="18" cy="12" r="6.8" fill="#bc002d"/></svg>`,
    KRW: `<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#ffffff"/><path d="M18 6.5a5.5 5.5 0 0 1 0 11 2.75 2.75 0 0 1 0-5.5 2.75 2.75 0 0 0 0-5.5z" fill="#cd2e3a"/><path d="M18 17.5a5.5 5.5 0 0 1 0-11 2.75 2.75 0 0 1 0 5.5 2.75 2.75 0 0 0 0 5.5z" fill="#0047a0"/><g stroke="#000000" stroke-width="1.2" stroke-linecap="round"><line x1="7" y1="6.5" x2="10.5" y2="4"/><line x1="8.2" y1="8" x2="11.7" y2="5.5"/><line x1="25.5" y1="4" x2="29" y2="6.5"/><line x1="24.3" y1="5.5" x2="27.8" y2="8"/><line x1="7" y1="17.5" x2="10.5" y2="20"/><line x1="8.2" y1="16" x2="11.7" y2="18.5"/><line x1="25.5" y1="20" x2="29" y2="17.5"/><line x1="24.3" y1="18.5" x2="27.8" y2="16"/></g></svg>`,
  };

  function getFlagSvg(code) {
    return FLAGS[code] || '';
  }

  const CURRENCIES = [
    { code: 'RUB', name: 'Российский рубль', symbol: '₽', flag: '🇷🇺', decimals: 2 },
    { code: 'USD', name: 'Доллар США', symbol: '$', flag: '🇺🇸', decimals: 2 },
    { code: 'EUR', name: 'Евро', symbol: '€', flag: '🇪🇺', decimals: 2 },
    { code: 'CNY', name: 'Китайский юань', symbol: '¥', flag: '🇨🇳', decimals: 2 },
    { code: 'KZT', name: 'Казахстанский тенге', symbol: '₸', flag: '🇰🇿', decimals: 2 },
    { code: 'UZS', name: 'Узбекский сум', symbol: "so'm", flag: '🇺🇿', decimals: 0 },
    { code: 'KGS', name: 'Киргизский сом', symbol: 'сом', flag: '🇰🇬', decimals: 2 },
    { code: 'JPY', name: 'Японская иена', symbol: '¥', flag: '🇯🇵', decimals: 0 },
    { code: 'KRW', name: 'Южнокорейская вона', symbol: '₩', flag: '🇰🇷', decimals: 0 },
  ];

  // Fallback baseline rates relative to 1 USD (used only if offline on very first launch)
  const FALLBACK_RATES = {
    USD: 1,
    RUB: 92.5,
    EUR: 0.92,
    CNY: 7.24,
    KZT: 495.0,
    UZS: 12850.0,
    KGS: 86.5,
    JPY: 152.0,
    KRW: 1390.0,
  };

  const STORAGE_KEYS = {
    RATES: 'valyuta_rates_v1',
    ACTIVE: 'valyuta_active_v1',
    PREV: 'valyuta_prev_v1',
    THEME: 'valyuta_theme_v1',
    FEE: 'valyuta_fee_v1',
    HISTORY: 'valyuta_history_v1',
    CALC_COLLAPSED: 'valyuta_calc_collapsed_v1',
  };

  const AUTO_REFRESH_MS = 5 * 60 * 1000; // 5 minutes

  // State
  let rates = { ...FALLBACK_RATES };
  let ratesTimestamp = null;
  let isLive = false;
  let activeCode = loadStorage(STORAGE_KEYS.ACTIVE, 'USD');
  let prevCode = loadStorage(STORAGE_KEYS.PREV, 'RUB');
  if (activeCode === prevCode) {
    prevCode = activeCode === 'USD' ? 'RUB' : 'USD';
  }
  let feePercent = parseFloat(loadStorage(STORAGE_KEYS.FEE, '0')) || 0;
  let history = loadJSON(STORAGE_KEYS.HISTORY, []);
  let expr = '100';
  let lastEvaluatedExpr = '';
  let justEvaluated = false;
  let deferredInstallPrompt = null;
  let toastTimer = null;

  // DOM Elements
  const $ = (id) => document.getElementById(id);
  const elStatusDot = $('status-dot');
  const elStatusText = $('status-text');
  const elRefreshBtn = $('refresh-btn');
  const elThemeBtn = $('theme-btn');
  const elFeeBtn = $('fee-btn');
  const elFeeBadge = $('fee-badge');
  const elFeeInfoInline = $('fee-info-inline');
  const elFeeInfoVal = $('fee-info-val');
  const elHistoryBtn = $('history-btn');
  const elInstallBtn = $('install-btn');

  const elActiveFlag = $('active-flag');
  const elActiveCode = $('active-code');
  const elActiveName = $('active-name');
  const elSwapBtn = $('swap-btn');
  const elSwapTargetCode = $('swap-target-code');
  const elCopyActiveBtn = $('copy-active-btn');
  const elExprLine = $('expression-line');
  const elAmountValue = $('amount-value');
  const elAmountSymbol = $('amount-symbol');
  const elCurrencyList = $('currency-list');
  const elKeypad = $('keypad');
  const elCalcPane = $('calculator-pane');
  const elMainGrid = document.querySelector('.main-grid');
  const elCalcToggleBar = $('calc-toggle-bar');

  const elFeeModal = $('fee-modal');
  const elCustomFeeInput = $('custom-fee-input');
  const elApplyFeeBtn = $('apply-fee-btn');
  const elHistoryModal = $('history-modal');
  const elHistoryList = $('history-list');
  const elClearHistoryBtn = $('clear-history-btn');
  const elToast = $('toast');

  // Helpers
  function loadStorage(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elToast.classList.remove('show');
    }, 2200);
  }

  function getCurrency(code) {
    return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
  }

  function formatNumber(num, decimals = 2) {
    if (!Number.isFinite(num)) return '0';
    const abs = Math.abs(num);
    let effectiveDecimals = decimals;
    if (abs > 0 && abs < 0.01) {
      effectiveDecimals = 4;
    } else if (decimals === 0 && abs > 0 && abs < 1) {
      effectiveDecimals = 2;
    }

    const fixed = num.toFixed(effectiveDecimals);
    const [intPart, decPart] = fixed.split('.');
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if (!decPart || /^0+$/.test(decPart)) {
      return formattedInt;
    }
    const trimmedDec = decPart.replace(/0+$/, '');
    return `${formattedInt}.${trimmedDec}`;
  }

  function formatDisplayExpr(rawExpr) {
    return rawExpr
      .replace(/\*/g, ' × ')
      .replace(/\//g, ' ÷ ')
      .replace(/\+/g, ' + ')
      .replace(/-/g, ' − ')
      .replace(/%/g, '%');
  }

  // Safe arithmetic expression evaluator (supports +, -, *, /, %, decimals)
  function evaluateExpression(raw) {
    if (!raw || typeof raw !== 'string') return 0;
    // Strip trailing operator for live preview
    let cleaned = raw.trim().replace(/[+\-*/]+$/, '');
    if (!cleaned) return 0;

    // Tokenize numbers (with optional %) and operators
    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (ch === ' ') {
        i++;
        continue;
      }
      if ('+-*/'.includes(ch)) {
        // Handle unary minus at start or after another operator
        if (ch === '-' && (tokens.length === 0 || typeof tokens[tokens.length - 1] === 'string')) {
          let numStr = '-';
          i++;
          while (i < cleaned.length && (/[0-9.]/.test(cleaned[i]))) {
            numStr += cleaned[i++];
          }
          let isPct = false;
          if (cleaned[i] === '%') {
            isPct = true;
            i++;
          }
          const val = parseFloat(numStr);
          tokens.push({ val: Number.isFinite(val) ? val : 0, isPct });
          continue;
        }
        tokens.push(ch);
        i++;
      } else if (/[0-9.]/.test(ch)) {
        let numStr = '';
        while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
          numStr += cleaned[i++];
        }
        let isPct = false;
        if (cleaned[i] === '%') {
          isPct = true;
          i++;
        }
        const val = parseFloat(numStr);
        tokens.push({ val: Number.isFinite(val) ? val : 0, isPct });
      } else {
        i++;
      }
    }

    if (tokens.length === 0) return 0;

    // Resolve smart percentages:
    // A + B% => A + (A * B / 100)
    // A - B% => A - (A * B / 100)
    // A * B% => A * (B / 100)
    // A / B% => A / (B / 100)
    // standalone B% => B / 100
    const resolved = [];
    for (let idx = 0; idx < tokens.length; idx++) {
      const tok = tokens[idx];
      if (typeof tok === 'object') {
        if (tok.isPct) {
          const prevOp = idx >= 2 ? tokens[idx - 1] : null;
          const prevNum = idx >= 2 && typeof resolved[resolved.length - 2] === 'number'
            ? resolved[resolved.length - 2]
            : null;
          if ((prevOp === '+' || prevOp === '-') && prevNum !== null) {
            resolved.push((prevNum * tok.val) / 100);
          } else {
            resolved.push(tok.val / 100);
          }
        } else {
          resolved.push(tok.val);
        }
      } else {
        resolved.push(tok);
      }
    }

    // First pass: * and /
    const pass1 = [resolved[0]];
    for (let idx = 1; idx < resolved.length; idx += 2) {
      const op = resolved[idx];
      const right = resolved[idx + 1];
      if (typeof right !== 'number') break;
      if (op === '*') {
        pass1[pass1.length - 1] *= right;
      } else if (op === '/') {
        pass1[pass1.length - 1] = right === 0 ? 0 : pass1[pass1.length - 1] / right;
      } else {
        pass1.push(op, right);
      }
    }

    // Second pass: + and -
    let result = typeof pass1[0] === 'number' ? pass1[0] : 0;
    for (let idx = 1; idx < pass1.length; idx += 2) {
      const op = pass1[idx];
      const right = pass1[idx + 1];
      if (typeof right !== 'number') break;
      if (op === '+') result += right;
      if (op === '-') result -= right;
    }

    return Number.isFinite(result) ? Math.round(result * 1e8) / 1e8 : 0;
  }

  // Theme
  function initTheme() {
    const saved = loadStorage(STORAGE_KEYS.THEME, null);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'dark');
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = $('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f1f5f9' : '#0b1120');
    }
    saveStorage(STORAGE_KEYS.THEME, theme);
  }

  // Rates Fetching
  function loadCachedRates() {
    const cached = loadJSON(STORAGE_KEYS.RATES, null);
    if (cached && cached.rates && cached.timestamp) {
      rates = { ...FALLBACK_RATES, ...cached.rates };
      ratesTimestamp = cached.timestamp;
      isLive = false;
      updateStatusUI();
    }
  }

  async function fetchLiveRates(manual = false) {
    elRefreshBtn.classList.add('spinning');
    if (manual) {
      elStatusText.textContent = 'Обновление курса...';
    }

    try {
      let fetchedRates = null;

      // Primary API: open.er-api.com
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.result === 'success' && data.rates) {
            fetchedRates = data.rates;
          }
        }
      } catch {
        // Try fallback
      }

      // Fallback API: fawazahmed0 currency-api
      if (!fetchedRates) {
        const res2 = await fetch(
          'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
          { cache: 'no-store' }
        );
        if (res2.ok) {
          const data2 = await res2.json();
          if (data2 && data2.usd) {
            fetchedRates = {};
            for (const c of CURRENCIES) {
              const key = c.code.toLowerCase();
              if (data2.usd[key]) {
                fetchedRates[c.code] = data2.usd[key];
              }
            }
            fetchedRates.USD = 1;
          }
        }
      }

      if (!fetchedRates) {
        throw new Error('All rate APIs unavailable');
      }

      const nextRates = { ...rates };
      for (const c of CURRENCIES) {
        if (typeof fetchedRates[c.code] === 'number' && fetchedRates[c.code] > 0) {
          nextRates[c.code] = fetchedRates[c.code];
        }
      }

      rates = nextRates;
      ratesTimestamp = Date.now();
      isLive = true;
      saveStorage(STORAGE_KEYS.RATES, JSON.stringify({ rates, timestamp: ratesTimestamp }));
      updateStatusUI();
      renderAll();

      if (manual) {
        showToast('Курсы валют обновлены');
      }
    } catch {
      isLive = false;
      updateStatusUI();
      if (manual) {
        showToast('Нет сети — показан сохранённый курс');
      }
    } finally {
      elRefreshBtn.classList.remove('spinning');
    }
  }

  function updateStatusUI() {
    elStatusDot.classList.remove('live', 'offline');
    if (isLive && navigator.onLine) {
      elStatusDot.classList.add('live');
    } else {
      elStatusDot.classList.add('offline');
    }

    if (ratesTimestamp) {
      const d = new Date(ratesTimestamp);
      const timeStr = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      elStatusText.textContent = isLive ? `Курс • ${timeStr}` : `Кэш • ${timeStr}`;
    } else {
      elStatusText.textContent = 'Базовый курс (офлайн)';
    }
  }

  // Rendering
  function renderActiveCard(currentValue) {
    const active = getCurrency(activeCode);
    elActiveFlag.innerHTML = getFlagSvg(active.code);
    elActiveCode.textContent = active.code;
    elActiveName.textContent = active.name;
    elAmountSymbol.textContent = active.symbol;
    elSwapTargetCode.textContent = prevCode;

    // Expression & Value display
    const hasOperator = /[+\-*/%]/.test(expr.replace(/^-/, ''));
    if (hasOperator) {
      elExprLine.textContent = `${formatDisplayExpr(expr)} =`;
      elAmountValue.textContent = formatNumber(currentValue, active.decimals);
    } else if (lastEvaluatedExpr) {
      elExprLine.textContent = `${formatDisplayExpr(lastEvaluatedExpr)} =`;
      elAmountValue.textContent = formatNumber(currentValue, active.decimals);
    } else {
      elExprLine.innerHTML = '&nbsp;';
      // Keep raw trailing dot or zeros while typing a plain number
      if (expr.endsWith('.')) {
        const intVal = parseFloat(expr.slice(0, -1)) || 0;
        elAmountValue.textContent = `${formatNumber(intVal, 0)}.`;
      } else {
        const dotIdx = expr.indexOf('.');
        if (dotIdx !== -1) {
          const intPart = parseFloat(expr.slice(0, dotIdx)) || 0;
          const decPart = expr.slice(dotIdx + 1);
          elAmountValue.textContent = `${formatNumber(intPart, 0)}.${decPart}`;
        } else {
          elAmountValue.textContent = formatNumber(currentValue, active.decimals);
        }
      }
    }
  }

  function renderCurrencyList(currentValue) {
    const activeRate = rates[activeCode] || 1;
    const feeMultiplier = 1 + feePercent / 100;

    // Put prevCode first in the list for convenience, then the rest
    const others = CURRENCIES.filter((c) => c.code !== activeCode).sort((a, b) => {
      if (a.code === prevCode) return -1;
      if (b.code === prevCode) return 1;
      return 0;
    });

    const fragment = document.createDocumentFragment();
    for (const cur of others) {
      const targetRate = rates[cur.code] || 1;
      const crossRate = targetRate / activeRate;
      const converted = currentValue * crossRate * feeMultiplier;

      const row = document.createElement('div');
      row.className = 'currency-row';
      row.setAttribute('role', 'listitem');
      row.dataset.code = cur.code;

      const formattedAmount = formatNumber(converted, cur.decimals);
      const formattedCross = formatNumber(crossRate, cur.decimals === 0 && crossRate >= 10 ? 2 : 4);

      row.innerHTML = `
        <div class="currency-row-left">
          <span class="currency-flag">${getFlagSvg(cur.code)}</span>
          <div class="currency-row-meta">
            <div class="currency-row-title">
              <span class="currency-code">${cur.code}</span>
              <span class="currency-name">${cur.name}</span>
            </div>
            <span class="currency-rate">1 ${activeCode} = ${formattedCross} ${cur.symbol}</span>
          </div>
        </div>
        <div class="currency-row-right">
          <div class="currency-converted">
            <span>${formattedAmount}</span><span class="currency-converted-sym">${cur.symbol}</span>
          </div>
          <button type="button" class="row-copy-btn" title="Копировать ${cur.code}" aria-label="Копировать сумму в ${cur.code}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>
      `;

      // Copy button click
      const copyBtn = row.querySelector('.row-copy-btn');
      copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(`${formattedAmount} ${cur.code}`, `Скопировано: ${formattedAmount} ${cur.symbol}`);
      });

      // Row click -> switch active currency
      row.addEventListener('click', () => {
        selectActiveCurrency(cur.code);
      });

      fragment.appendChild(row);
    }

    elCurrencyList.innerHTML = '';
    elCurrencyList.appendChild(fragment);
  }

  function renderFeeBadges() {
    if (feePercent !== 0) {
      const sign = feePercent > 0 ? '+' : '';
      elFeeBadge.textContent = `${sign}${feePercent}%`;
      elFeeBadge.hidden = false;
      elFeeInfoVal.textContent = `${sign}${feePercent}%`;
      elFeeInfoInline.hidden = false;
    } else {
      elFeeBadge.hidden = true;
      elFeeInfoInline.hidden = true;
    }
  }

  function renderAll() {
    const val = evaluateExpression(expr);
    renderActiveCard(val);
    renderCurrencyList(val);
    renderFeeBadges();
  }

  // Actions
  function selectActiveCurrency(newCode) {
    if (newCode === activeCode) return;
    prevCode = activeCode;
    activeCode = newCode;
    saveStorage(STORAGE_KEYS.ACTIVE, activeCode);
    saveStorage(STORAGE_KEYS.PREV, prevCode);
    renderAll();
  }

  function swapCurrencies() {
    const target = prevCode;
    prevCode = activeCode;
    activeCode = target;
    saveStorage(STORAGE_KEYS.ACTIVE, activeCode);
    saveStorage(STORAGE_KEYS.PREV, prevCode);
    renderAll();
  }

  async function copyText(text, toastMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(toastMessage);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(toastMessage);
    }
  }

  // Calculator Input Handling
  function inputDigit(d) {
    if (justEvaluated) {
      expr = d === '00' ? '0' : d;
      lastEvaluatedExpr = '';
      justEvaluated = false;
    } else if (expr === '0') {
      expr = d === '00' ? '0' : d;
    } else {
      // Prevent excessively long numbers
      if (expr.length < 28) {
        expr += d;
      }
    }
    renderAll();
  }

  function inputDecimal() {
    if (justEvaluated) {
      expr = '0.';
      lastEvaluatedExpr = '';
      justEvaluated = false;
      renderAll();
      return;
    }
    // Check current number segment after last operator
    const parts = expr.split(/[+\-*/]/);
    const currentNum = parts[parts.length - 1];
    if (!currentNum.includes('.')) {
      expr += currentNum === '' ? '0.' : '.';
      renderAll();
    }
  }

  function inputOperator(op) {
    justEvaluated = false;
    lastEvaluatedExpr = '';
    if (op === '%') {
      // Append % only if last char is a digit
      if (/[0-9]$/.test(expr)) {
        expr += '%';
        renderAll();
      }
      return;
    }
    if (/[+\-*/]$/.test(expr)) {
      expr = expr.slice(0, -1) + op;
    } else {
      expr += op;
    }
    renderAll();
  }

  function clearCalc() {
    expr = '0';
    lastEvaluatedExpr = '';
    justEvaluated = false;
    renderAll();
  }

  function backspaceCalc() {
    justEvaluated = false;
    lastEvaluatedExpr = '';
    if (expr.length <= 1) {
      expr = '0';
    } else {
      expr = expr.slice(0, -1);
    }
    renderAll();
  }

  function evaluateCalc() {
    const result = evaluateExpression(expr);
    const hadOp = /[+\-*/%]/.test(expr.replace(/^-/, ''));
    if (hadOp) {
      addToHistory(expr, result, activeCode);
      lastEvaluatedExpr = expr;
    } else {
      lastEvaluatedExpr = '';
    }
    expr = String(result);
    justEvaluated = true;
    renderAll();
  }

  // History
  function addToHistory(rawExpr, result, code) {
    const item = {
      expr: rawExpr,
      result,
      code,
      time: Date.now(),
    };
    history.unshift(item);
    if (history.length > 20) history.length = 20;
    saveStorage(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  }

  function renderHistory() {
    if (!history.length) {
      elHistoryList.innerHTML = '<div class="empty-state">История пока пуста. Нажмите «=» после вычисления.</div>';
      return;
    }

    elHistoryList.innerHTML = '';
    for (const item of history) {
      const cur = getCurrency(item.code);
      const timeStr = new Date(item.time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'history-item';
      btn.innerHTML = `
        <div>
          <div class="history-expr">${formatDisplayExpr(item.expr)}</div>
          <div class="history-res">${formatNumber(item.result, cur.decimals)} ${cur.code} <span class="history-flag">${getFlagSvg(cur.code)}</span></div>
        </div>
        <span class="history-time">${timeStr}</span>
      `;
      btn.addEventListener('click', () => {
        activeCode = item.code;
        expr = String(item.result);
        lastEvaluatedExpr = item.expr;
        justEvaluated = true;
        saveStorage(STORAGE_KEYS.ACTIVE, activeCode);
        elHistoryModal.hidden = true;
        renderAll();
        showToast('Расчёт восстановлен');
      });
      elHistoryList.appendChild(btn);
    }
  }

  // Event Listeners
  elKeypad.addEventListener('click', (e) => {
    const btn = e.target.closest('button.key');
    if (!btn) return;
    if (btn.dataset.digit !== undefined) {
      inputDigit(btn.dataset.digit);
    } else if (btn.dataset.op !== undefined) {
      inputOperator(btn.dataset.op);
    } else if (btn.dataset.action === 'decimal') {
      inputDecimal();
    } else if (btn.dataset.action === 'clear') {
      clearCalc();
    } else if (btn.dataset.action === 'backspace') {
      backspaceCalc();
    } else if (btn.dataset.action === 'equals') {
      evaluateCalc();
    }
  });

  // Quick preset chips
  $('quick-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    expr = chip.dataset.preset;
    lastEvaluatedExpr = '';
    justEvaluated = true;
    renderAll();
  });

  // Physical Keyboard support
  document.addEventListener('keydown', (e) => {
    if (!elFeeModal.hidden || !elHistoryModal.hidden) {
      if (e.key === 'Escape') {
        elFeeModal.hidden = true;
        elHistoryModal.hidden = true;
      }
      return;
    }
    if (e.target.tagName === 'INPUT') return;

    if (/^[0-9]$/.test(e.key)) {
      inputDigit(e.key);
    } else if (e.key === '.' || e.key === ',') {
      e.preventDefault();
      inputDecimal();
    } else if (['+', '-', '*', '/', '%'].includes(e.key)) {
      e.preventDefault();
      inputOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      evaluateCalc();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      backspaceCalc();
    } else if (e.key === 'Escape' || e.key === 'Delete') {
      e.preventDefault();
      clearCalc();
    }
  });

  // Topbar & Card Actions
  elRefreshBtn.addEventListener('click', () => fetchLiveRates(true));
  $('rate-status-btn').addEventListener('click', () => fetchLiveRates(true));
  elSwapBtn.addEventListener('click', swapCurrencies);

  elCopyActiveBtn.addEventListener('click', () => {
    const val = evaluateExpression(expr);
    const cur = getCurrency(activeCode);
    const formatted = formatNumber(val, cur.decimals);
    copyText(`${formatted} ${cur.code}`, `Скопировано: ${formatted} ${cur.symbol}`);
  });

  elThemeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Mobile Calculator Collapse/Expand
  function setCalcCollapsed(collapsed) {
    elCalcPane.classList.toggle('collapsed', collapsed);
    elMainGrid.classList.toggle('calc-collapsed', collapsed);
    saveStorage(STORAGE_KEYS.CALC_COLLAPSED, collapsed ? '1' : '0');
  }

  elCalcToggleBar.addEventListener('click', () => {
    setCalcCollapsed(!elCalcPane.classList.contains('collapsed'));
  });

  // Fee Modal
  function syncFeeChips() {
    document.querySelectorAll('.fee-chip').forEach((chip) => {
      chip.classList.toggle('active', parseFloat(chip.dataset.fee) === feePercent);
    });
  }

  elFeeBtn.addEventListener('click', () => {
    elCustomFeeInput.value = feePercent;
    syncFeeChips();
    elFeeModal.hidden = false;
  });

  document.querySelectorAll('.fee-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = parseFloat(chip.dataset.fee) || 0;
      elCustomFeeInput.value = val;
      document.querySelectorAll('.fee-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  elApplyFeeBtn.addEventListener('click', () => {
    const val = parseFloat(elCustomFeeInput.value);
    feePercent = Number.isFinite(val) ? Math.max(-50, Math.min(100, val)) : 0;
    saveStorage(STORAGE_KEYS.FEE, feePercent);
    elFeeModal.hidden = true;
    renderAll();
    showToast(feePercent === 0 ? 'Комиссия отключена' : `Комиссия: ${feePercent > 0 ? '+' : ''}${feePercent}%`);
  });

  // History Modal
  elHistoryBtn.addEventListener('click', () => {
    renderHistory();
    elHistoryModal.hidden = false;
  });

  elClearHistoryBtn.addEventListener('click', () => {
    history = [];
    saveStorage(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    renderHistory();
    showToast('История очищена');
  });

  // Close Modals
  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      $(btn.dataset.close).hidden = true;
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  // PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    elInstallBtn.hidden = false;
  });

  elInstallBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      elInstallBtn.hidden = true;
    }
    deferredInstallPrompt = null;
  });

  // Auto-refresh hooks
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      fetchLiveRates(false);
    }
  }, AUTO_REFRESH_MS);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const age = ratesTimestamp ? Date.now() - ratesTimestamp : Infinity;
      if (age > 2 * 60 * 1000) {
        fetchLiveRates(false);
      }
    }
  });

  window.addEventListener('online', () => fetchLiveRates(false));
  window.addEventListener('offline', updateStatusUI);

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initialize
  initTheme();
  loadCachedRates();
  if (loadStorage(STORAGE_KEYS.CALC_COLLAPSED, '0') === '1') {
    setCalcCollapsed(true);
  }
  renderAll();
  fetchLiveRates(false);
})();
