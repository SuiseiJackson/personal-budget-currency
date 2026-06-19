const CURRENCIES = {
  CNY: { symbol: "¥", names: { "zh-CN": "人民币", "zh-HK": "人民幣", en: "Chinese Yuan" } },
  USD: { symbol: "$", names: { "zh-CN": "美元", "zh-HK": "美元", en: "US Dollar" } },
  JPY: { symbol: "¥", names: { "zh-CN": "日元", "zh-HK": "日圓", en: "Japanese Yen" } },
  HKD: { symbol: "HK$", names: { "zh-CN": "港元", "zh-HK": "港元", en: "Hong Kong Dollar" } },
  GBP: { symbol: "£", names: { "zh-CN": "英镑", "zh-HK": "英鎊", en: "British Pound" } },
  EUR: { symbol: "€", names: { "zh-CN": "欧元", "zh-HK": "歐元", en: "Euro" } },
  AUD: { symbol: "A$", names: { "zh-CN": "澳元", "zh-HK": "澳元", en: "Australian Dollar" } }
};

const TRANSLATIONS = {
  "zh-CN": {
    appTitle: "多货币个人记账",
    totalIncome: "总收入",
    totalExpense: "总支出",
    balance: "结余",
    recordCount: "记录数",
    addRecord: "添加记录",
    type: "类型",
    income: "收入",
    expense: "支出",
    amount: "金额",
    amountPlaceholder: "例如 128.50",
    currency: "货币",
    category: "分类",
    note: "备注",
    notePlaceholder: "例如 午餐、工资、交通",
    date: "日期",
    saveRecord: "保存记录",
    converter: "汇率转换",
    refreshRates: "更新汇率",
    from: "从",
    to: "到",
    baseHelper: "默认以人民币统计，所有记录会用最新汇率折算。",
    expenseCategories: "支出分类",
    records: "记账记录",
    clearAll: "清空",
    ratesBy: "汇率来源",
    waitingRates: "等待更新汇率",
    updatingRates: "正在更新汇率...",
    rateUpdated: "汇率已更新",
    rateCached: "汇率缓存",
    rateFailed: "汇率更新失败，使用本地缓存",
    conversionHint: "请输入金额并选择货币",
    waitingAmountOrRate: "等待金额或汇率",
    emptyRecords: "还没有记录，先添加一笔收入或支出吧。",
    emptyChart: "支出分类统计会显示在这里。",
    approx: "约",
    pendingRate: "等待汇率",
    delete: "删除",
    clearConfirm: "确定要清空所有记账记录吗？",
    categories: {
      salary: "工资",
      freelance: "兼职",
      investment: "投资",
      gift: "礼金",
      refund: "退款",
      otherIncome: "其他收入",
      food: "餐饮",
      transport: "交通",
      shopping: "购物",
      rent: "房租",
      entertainment: "娱乐",
      study: "学习",
      travel: "旅行",
      otherExpense: "其他支出"
    }
  },
  "zh-HK": {
    appTitle: "多貨幣個人記帳",
    totalIncome: "總收入",
    totalExpense: "總支出",
    balance: "結餘",
    recordCount: "記錄數",
    addRecord: "新增記錄",
    type: "類型",
    income: "收入",
    expense: "支出",
    amount: "金額",
    amountPlaceholder: "例如 128.50",
    currency: "貨幣",
    category: "分類",
    note: "備註",
    notePlaceholder: "例如 午餐、薪金、交通",
    date: "日期",
    saveRecord: "儲存記錄",
    converter: "匯率換算",
    refreshRates: "更新匯率",
    from: "由",
    to: "至",
    baseHelper: "預設以人民幣統計，所有記錄會用最新匯率折算。",
    expenseCategories: "支出分類",
    records: "記帳記錄",
    clearAll: "清空",
    ratesBy: "匯率來源",
    waitingRates: "等待更新匯率",
    updatingRates: "正在更新匯率...",
    rateUpdated: "匯率已更新",
    rateCached: "匯率快取",
    rateFailed: "匯率更新失敗，使用本地快取",
    conversionHint: "請輸入金額並選擇貨幣",
    waitingAmountOrRate: "等待金額或匯率",
    emptyRecords: "暫時未有記錄，先新增一筆收入或支出吧。",
    emptyChart: "支出分類統計會顯示在這裡。",
    approx: "約",
    pendingRate: "等待匯率",
    delete: "刪除",
    clearConfirm: "確定要清空所有記帳記錄嗎？",
    categories: {
      salary: "薪金",
      freelance: "兼職",
      investment: "投資",
      gift: "禮金",
      refund: "退款",
      otherIncome: "其他收入",
      food: "餐飲",
      transport: "交通",
      shopping: "購物",
      rent: "租金",
      entertainment: "娛樂",
      study: "學習",
      travel: "旅行",
      otherExpense: "其他支出"
    }
  },
  en: {
    appTitle: "Multi-Currency Budget",
    totalIncome: "Total Income",
    totalExpense: "Total Expense",
    balance: "Balance",
    recordCount: "Records",
    addRecord: "Add Record",
    type: "Type",
    income: "Income",
    expense: "Expense",
    amount: "Amount",
    amountPlaceholder: "Example 128.50",
    currency: "Currency",
    category: "Category",
    note: "Note",
    notePlaceholder: "Example lunch, salary, transport",
    date: "Date",
    saveRecord: "Save Record",
    converter: "Exchange Converter",
    refreshRates: "Refresh Rates",
    from: "From",
    to: "To",
    baseHelper: "Totals are shown in CNY by default using the latest exchange rates.",
    expenseCategories: "Expense Categories",
    records: "Records",
    clearAll: "Clear",
    ratesBy: "Rates by",
    waitingRates: "Waiting for rates",
    updatingRates: "Updating rates...",
    rateUpdated: "Rates updated",
    rateCached: "Cached rates",
    rateFailed: "Rate update failed, using local cache",
    conversionHint: "Enter an amount and choose currencies",
    waitingAmountOrRate: "Waiting for amount or rate",
    emptyRecords: "No records yet. Add your first income or expense.",
    emptyChart: "Expense category stats will appear here.",
    approx: "Approx.",
    pendingRate: "Waiting for rate",
    delete: "Delete",
    clearConfirm: "Clear all budget records?",
    categories: {
      salary: "Salary",
      freelance: "Freelance",
      investment: "Investment",
      gift: "Gift",
      refund: "Refund",
      otherIncome: "Other income",
      food: "Food",
      transport: "Transport",
      shopping: "Shopping",
      rent: "Rent",
      entertainment: "Entertainment",
      study: "Study",
      travel: "Travel",
      otherExpense: "Other expense"
    }
  }
};

const CATEGORY_SETS = {
  income: ["salary", "freelance", "investment", "gift", "refund", "otherIncome"],
  expense: ["food", "transport", "shopping", "rent", "entertainment", "study", "travel", "otherExpense"]
};

const LEGACY_CATEGORY_MAP = {
  "工资": "salary",
  "薪金": "salary",
  "兼职": "freelance",
  "兼職": "freelance",
  "投资": "investment",
  "投資": "investment",
  "礼金": "gift",
  "禮金": "gift",
  "退款": "refund",
  "其他收入": "otherIncome",
  "餐饮": "food",
  "餐飲": "food",
  "交通": "transport",
  "购物": "shopping",
  "購物": "shopping",
  "房租": "rent",
  "租金": "rent",
  "娱乐": "entertainment",
  "娛樂": "entertainment",
  "学习": "study",
  "學習": "study",
  "旅行": "travel",
  "其他支出": "otherExpense"
};

const CURRENCY_CODES = Object.keys(CURRENCIES);
const STORAGE_KEY = "personal-budget-currency-records";
const RATES_KEY = "personal-budget-currency-rates";
const LANGUAGE_KEY = "personal-budget-currency-language";
const BASE_CURRENCY = "CNY";
const API_BASE = "https://open.er-api.com/v6/latest";

const entryForm = document.querySelector("#entryForm");
const typeInput = document.querySelector("#typeInput");
const amountInput = document.querySelector("#amountInput");
const currencyInput = document.querySelector("#currencyInput");
const categoryInput = document.querySelector("#categoryInput");
const noteInput = document.querySelector("#noteInput");
const dateInput = document.querySelector("#dateInput");
const languageInput = document.querySelector("#languageInput");
const incomeTotal = document.querySelector("#incomeTotal");
const expenseTotal = document.querySelector("#expenseTotal");
const balanceTotal = document.querySelector("#balanceTotal");
const recordCount = document.querySelector("#recordCount");
const recordsList = document.querySelector("#recordsList");
const categoryBars = document.querySelector("#categoryBars");
const rateStatus = document.querySelector("#rateStatus");
const refreshRates = document.querySelector("#refreshRates");
const convertAmount = document.querySelector("#convertAmount");
const fromCurrency = document.querySelector("#fromCurrency");
const toCurrency = document.querySelector("#toCurrency");
const conversionResult = document.querySelector("#conversionResult");
const clearAll = document.querySelector("#clearAll");

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "zh-CN";
let records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let rates = JSON.parse(localStorage.getItem(RATES_KEY)) || {
  date: "",
  base: BASE_CURRENCY,
  values: CURRENCY_CODES.reduce((map, code) => ({ ...map, [code]: code === BASE_CURRENCY ? 1 : null }), {})
};

function t(key) {
  return TRANSLATIONS[currentLanguage][key] || TRANSLATIONS["zh-CN"][key] || key;
}

function getLocale() {
  if (currentLanguage === "zh-HK") {
    return "zh-Hant-HK";
  }

  if (currentLanguage === "en") {
    return "en-US";
  }

  return "zh-CN";
}

function categoryLabel(categoryKey) {
  const normalized = LEGACY_CATEGORY_MAP[categoryKey] || categoryKey;
  return TRANSLATIONS[currentLanguage].categories[normalized] || categoryKey;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currencyLabel(code) {
  return `${CURRENCIES[code].names[currentLanguage]} (${code})`;
}

function fillCurrencySelect(select, selected = BASE_CURRENCY) {
  select.innerHTML = CURRENCY_CODES.map((code) => (
    `<option value="${code}" ${code === selected ? "selected" : ""}>${currencyLabel(code)}</option>`
  )).join("");
}

function fillCategorySelect(selectedCategory = "") {
  const categories = CATEGORY_SETS[typeInput.value];
  const selected = LEGACY_CATEGORY_MAP[selectedCategory] || selectedCategory || categories[0];

  categoryInput.innerHTML = categories.map((category) => (
    `<option value="${category}" ${category === selected ? "selected" : ""}>${categoryLabel(category)}</option>`
  )).join("");
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = t("appTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  languageInput.value = currentLanguage;
  const typeValue = typeInput.value;
  typeInput.querySelector("option[value='expense']").textContent = t("expense");
  typeInput.querySelector("option[value='income']").textContent = t("income");
  typeInput.value = typeValue;

  const selectedCurrency = currencyInput.value || BASE_CURRENCY;
  const selectedFrom = fromCurrency.value || "USD";
  const selectedTo = toCurrency.value || BASE_CURRENCY;
  const selectedCategory = categoryInput.value;

  fillCurrencySelect(currencyInput, selectedCurrency);
  fillCurrencySelect(fromCurrency, selectedFrom);
  fillCurrencySelect(toCurrency, selectedTo);
  fillCategorySelect(selectedCategory);

  if (rates.date) {
    setRateStatus(`${t("rateCached")}：${formatRateDate(rates.date)}`);
  } else {
    setRateStatus(t("waitingRates"));
  }
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function saveRates() {
  localStorage.setItem(RATES_KEY, JSON.stringify(rates));
}

function formatMoney(amount, currency = BASE_CURRENCY) {
  return new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol"
  }).format(amount || 0);
}

function formatRateDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString(getLocale());
}

function setRateStatus(message) {
  rateStatus.textContent = message;
}

function rateToBase(currency) {
  if (currency === BASE_CURRENCY) {
    return 1;
  }

  const rate = rates.values[currency];
  return rate ? 1 / rate : null;
}

function convertCurrency(amount, from, to) {
  if (from === to) {
    return amount;
  }

  const fromToBase = rateToBase(from);
  const toRate = rates.values[to];

  if (!fromToBase || !toRate) {
    return null;
  }

  return amount * fromToBase * toRate;
}

async function fetchRates() {
  setRateStatus(t("updatingRates"));
  refreshRates.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/${BASE_CURRENCY}`);

    if (!response.ok) {
      throw new Error("Exchange rate API unavailable");
    }

    const data = await response.json();
    if (data.result !== "success") {
      throw new Error("Exchange rate API returned an error");
    }

    rates = {
      date: data.time_last_update_utc,
      base: data.base_code,
      values: {
        ...CURRENCY_CODES.reduce((map, code) => ({ ...map, [code]: data.rates[code] }), {}),
        [BASE_CURRENCY]: 1
      }
    };
    saveRates();
    setRateStatus(`${t("rateUpdated")}：${formatRateDate(data.time_last_update_utc)}`);
  } catch (error) {
    setRateStatus(t("rateFailed"));
  } finally {
    refreshRates.disabled = false;
    render();
  }
}

function addRecord(record) {
  records.unshift(record);
  saveRecords();
  render();
}

function deleteRecord(id) {
  records = records.filter((record) => record.id !== id);
  saveRecords();
  render();
}

function totalsInBase() {
  return records.reduce((totals, record) => {
    const amountInBase = convertCurrency(record.amount, record.currency, BASE_CURRENCY);

    if (amountInBase === null) {
      return totals;
    }

    totals[record.type] += amountInBase;
    return totals;
  }, { income: 0, expense: 0 });
}

function renderSummary() {
  const totals = totalsInBase();
  incomeTotal.textContent = formatMoney(totals.income);
  expenseTotal.textContent = formatMoney(totals.expense);
  balanceTotal.textContent = formatMoney(totals.income - totals.expense);
  recordCount.textContent = records.length;
}

function renderRecords() {
  if (records.length === 0) {
    recordsList.innerHTML = `<div class="empty">${t("emptyRecords")}</div>`;
    return;
  }

  recordsList.innerHTML = records.map((record) => {
    const converted = convertCurrency(record.amount, record.currency, BASE_CURRENCY);
    const convertedText = converted === null ? t("pendingRate") : `${t("approx")} ${formatMoney(converted)}`;
    const sign = record.type === "income" ? "+" : "-";
    const note = record.note || categoryLabel(record.category);

    return `
      <article class="record">
        <div>
          <p class="record-title">${escapeHtml(note)}</p>
          <p class="record-meta">${escapeHtml(record.date)} · ${escapeHtml(categoryLabel(record.category))} · ${escapeHtml(currencyLabel(record.currency))}</p>
        </div>
        <div class="record-amount ${record.type}">
          ${sign}${formatMoney(record.amount, record.currency)}
          <p class="record-meta">${convertedText}</p>
        </div>
        <button class="delete-record" type="button" data-id="${record.id}">${t("delete")}</button>
      </article>
    `;
  }).join("");

  recordsList.querySelectorAll(".delete-record").forEach((button) => {
    button.addEventListener("click", () => deleteRecord(button.dataset.id));
  });
}

function renderCategoryBars() {
  const expenseRecords = records.filter((record) => record.type === "expense");
  const categoryTotals = {};

  expenseRecords.forEach((record) => {
    const amount = convertCurrency(record.amount, record.currency, BASE_CURRENCY);
    if (amount !== null) {
      const category = LEGACY_CATEGORY_MAP[record.category] || record.category;
      categoryTotals[category] = (categoryTotals[category] || 0) + amount;
    }
  });

  const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, amount]) => amount), 0);

  if (entries.length === 0) {
    categoryBars.innerHTML = `<div class="empty">${t("emptyChart")}</div>`;
    return;
  }

  categoryBars.innerHTML = entries.map(([category, amount]) => {
    const width = max ? Math.max(5, (amount / max) * 100) : 0;
    return `
      <div class="bar-row">
        <div class="bar-label">
          <span>${categoryLabel(category)}</span>
          <span>${formatMoney(amount)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${width}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderConversion() {
  const amount = Number(convertAmount.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const converted = convertCurrency(amount, from, to);

  if (!amount || converted === null) {
    conversionResult.textContent = amount ? t("waitingAmountOrRate") : t("conversionHint");
    return;
  }

  conversionResult.textContent = `${formatMoney(amount, from)} = ${formatMoney(converted, to)}`;
}

function render() {
  renderSummary();
  renderRecords();
  renderCategoryBars();
  renderConversion();
}

entryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  addRecord({
    id: crypto.randomUUID(),
    type: typeInput.value,
    amount: Number(amountInput.value),
    currency: currencyInput.value,
    category: categoryInput.value,
    note: noteInput.value.trim(),
    date: dateInput.value
  });

  entryForm.reset();
  dateInput.valueAsDate = new Date();
  typeInput.value = "expense";
  fillCategorySelect();
  currencyInput.value = BASE_CURRENCY;
});

typeInput.addEventListener("change", () => fillCategorySelect());
refreshRates.addEventListener("click", fetchRates);
convertAmount.addEventListener("input", renderConversion);
fromCurrency.addEventListener("change", renderConversion);
toCurrency.addEventListener("change", renderConversion);

languageInput.addEventListener("change", () => {
  currentLanguage = languageInput.value;
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  applyTranslations();
  render();
});

clearAll.addEventListener("click", () => {
  if (!records.length) {
    return;
  }

  const confirmed = window.confirm(t("clearConfirm"));
  if (confirmed) {
    records = [];
    saveRecords();
    render();
  }
});

dateInput.valueAsDate = new Date();
applyTranslations();
render();
fetchRates();
