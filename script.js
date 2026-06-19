const CURRENCIES = {
  CNY: { name: "人民币", symbol: "¥" },
  USD: { name: "美元", symbol: "$" },
  JPY: { name: "日元", symbol: "¥" },
  HKD: { name: "港元", symbol: "HK$" },
  GBP: { name: "英镑", symbol: "£" },
  EUR: { name: "欧元", symbol: "€" },
  AUD: { name: "澳元", symbol: "A$" }
};

const CURRENCY_CODES = Object.keys(CURRENCIES);
const STORAGE_KEY = "personal-budget-currency-records";
const RATES_KEY = "personal-budget-currency-rates";
const BASE_CURRENCY = "CNY";
const API_BASE = "https://open.er-api.com/v6/latest";

const incomeCategories = ["工资", "兼职", "投资", "礼金", "退款", "其他收入"];
const expenseCategories = ["餐饮", "交通", "购物", "房租", "娱乐", "学习", "旅行", "其他支出"];

const entryForm = document.querySelector("#entryForm");
const typeInput = document.querySelector("#typeInput");
const amountInput = document.querySelector("#amountInput");
const currencyInput = document.querySelector("#currencyInput");
const categoryInput = document.querySelector("#categoryInput");
const noteInput = document.querySelector("#noteInput");
const dateInput = document.querySelector("#dateInput");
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

let records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let rates = JSON.parse(localStorage.getItem(RATES_KEY)) || {
  date: "",
  base: BASE_CURRENCY,
  values: CURRENCY_CODES.reduce((map, code) => ({ ...map, [code]: code === BASE_CURRENCY ? 1 : null }), {})
};

function currencyLabel(code) {
  return `${CURRENCIES[code].name} (${code})`;
}

function fillCurrencySelect(select, selected = BASE_CURRENCY) {
  select.innerHTML = CURRENCY_CODES.map((code) => (
    `<option value="${code}" ${code === selected ? "selected" : ""}>${currencyLabel(code)}</option>`
  )).join("");
}

function fillCategorySelect() {
  const categories = typeInput.value === "income" ? incomeCategories : expenseCategories;
  categoryInput.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join("");
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function saveRates() {
  localStorage.setItem(RATES_KEY, JSON.stringify(rates));
}

function formatMoney(amount, currency = BASE_CURRENCY) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol"
  }).format(amount || 0);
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
  rateStatus.textContent = "正在更新汇率...";
  refreshRates.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/${BASE_CURRENCY}`);

    if (!response.ok) {
      throw new Error("汇率接口暂时不可用");
    }

    const data = await response.json();
    if (data.result !== "success") {
      throw new Error("汇率接口返回错误");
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
    rateStatus.textContent = `汇率已更新：${new Date(data.time_last_update_utc).toLocaleDateString("zh-CN")}`;
  } catch (error) {
    rateStatus.textContent = "汇率更新失败，使用本地缓存";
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
    recordsList.innerHTML = `<div class="empty">还没有记录，先添加一笔收入或支出吧。</div>`;
    return;
  }

  recordsList.innerHTML = records.map((record) => {
    const converted = convertCurrency(record.amount, record.currency, BASE_CURRENCY);
    const convertedText = converted === null ? "等待汇率" : `约 ${formatMoney(converted)}`;
    const sign = record.type === "income" ? "+" : "-";
    const note = record.note || record.category;

    return `
      <article class="record">
        <div>
          <p class="record-title">${note}</p>
          <p class="record-meta">${record.date} · ${record.category} · ${currencyLabel(record.currency)}</p>
        </div>
        <div class="record-amount ${record.type}">
          ${sign}${formatMoney(record.amount, record.currency)}
          <p class="record-meta">${convertedText}</p>
        </div>
        <button class="delete-record" type="button" data-id="${record.id}">删除</button>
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
      categoryTotals[record.category] = (categoryTotals[record.category] || 0) + amount;
    }
  });

  const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, amount]) => amount), 0);

  if (entries.length === 0) {
    categoryBars.innerHTML = `<div class="empty">支出分类统计会显示在这里。</div>`;
    return;
  }

  categoryBars.innerHTML = entries.map(([category, amount]) => {
    const width = max ? Math.max(5, (amount / max) * 100) : 0;
    return `
      <div class="bar-row">
        <div class="bar-label">
          <span>${category}</span>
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
    conversionResult.textContent = "等待金额或汇率";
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

typeInput.addEventListener("change", fillCategorySelect);
refreshRates.addEventListener("click", fetchRates);
convertAmount.addEventListener("input", renderConversion);
fromCurrency.addEventListener("change", renderConversion);
toCurrency.addEventListener("change", renderConversion);

clearAll.addEventListener("click", () => {
  if (!records.length) {
    return;
  }

  const confirmed = window.confirm("确定要清空所有记账记录吗？");
  if (confirmed) {
    records = [];
    saveRecords();
    render();
  }
});

fillCurrencySelect(currencyInput, BASE_CURRENCY);
fillCurrencySelect(fromCurrency, "USD");
fillCurrencySelect(toCurrency, BASE_CURRENCY);
fillCategorySelect();
dateInput.valueAsDate = new Date();

if (rates.date) {
  rateStatus.textContent = `汇率缓存：${rates.date}`;
}

render();
fetchRates();
