# 多货币个人记账小工具 / 多貨幣個人記帳工具 / Multi-Currency Budget Tracker

Languages: [简体中文](#简体中文) | [繁體中文](#繁體中文) | [English](#english)

## 简体中文

这是一个适合新手进阶练习的多货币个人记账项目。它支持网页模式、轻量本地启动方式和 Electron 桌面端源码，可以记录不同货币账目、自动汇率换算、收入支出统计和支出分类图表。

### 功能

- 添加收入和支出记录
- 支持人民币、美元、日元、港元、英镑、欧元、澳元
- 联网查询最新汇率
- 默认折算为人民币统计
- 汇率转换计算器
- 支出分类统计图
- 记录保存在浏览器本地
- 简体中文、繁体中文、英语界面切换
- Windows 轻量版启动器
- Electron 桌面端源码和应用图标
- 可直接打开 `index.html` 使用

### 使用的汇率接口

项目使用 ExchangeRate-API 的 Open Access 接口查询汇率：

```text
https://open.er-api.com/v6/latest/CNY
```

这个开放接口不需要 API Key，适合个人项目和学习项目。页面底部保留了接口来源说明。

### 网页模式使用方法

1. 用浏览器打开 `index.html`。
2. 等待页面自动更新汇率。
3. 添加收入或支出记录。
4. 在顶部查看总收入、总支出和结余。
5. 使用汇率转换区进行不同货币换算。

### 轻量本地版使用方法

本地轻量版启动器位于：

```text
Multi-Currency Budget Lite.lnk
```

它会使用电脑已有的 Microsoft Edge 以应用窗口方式打开工具，因此体积比完整 Electron 打包版小很多。

### Electron 桌面端

如果需要重新安装依赖并打包：

```bash
npm install
npm run build
```

### 适合练习的知识

- 表单处理
- 本地数据保存
- 网络 API 请求
- 汇率换算逻辑
- 分类统计
- 多语言界面
- Electron 桌面应用
- 响应式网页布局

## 繁體中文

這是一個適合新手進階練習的多貨幣個人記帳項目。它支援網頁模式、輕量本地啟動方式和 Electron 桌面端源碼，可以記錄不同貨幣帳目、自動匯率換算、收入支出統計和支出分類圖表。

### 功能

- 新增收入和支出記錄
- 支援人民幣、美元、日圓、港元、英鎊、歐元、澳元
- 連網查詢最新匯率
- 預設折算為人民幣統計
- 匯率換算計算器
- 支出分類統計圖
- 記錄保存在瀏覽器本地
- 簡體中文、繁體中文、英文介面切換
- Windows 輕量版啟動器
- Electron 桌面端源碼和應用程式圖示
- 可直接開啟 `index.html` 使用

### 使用的匯率接口

項目使用 ExchangeRate-API 的 Open Access 接口查詢匯率：

```text
https://open.er-api.com/v6/latest/CNY
```

這個開放接口不需要 API Key，適合個人項目和學習項目。頁面底部保留了接口來源說明。

### 網頁模式使用方法

1. 用瀏覽器開啟 `index.html`。
2. 等待頁面自動更新匯率。
3. 新增收入或支出記錄。
4. 在頂部查看總收入、總支出和結餘。
5. 使用匯率換算區進行不同貨幣換算。

### 輕量本地版使用方法

本地輕量版啟動器位於：

```text
Multi-Currency Budget Lite.lnk
```

它會使用電腦已有的 Microsoft Edge 以應用程式視窗方式開啟工具，因此體積比完整 Electron 打包版小很多。

### Electron 桌面端

如果需要重新安裝依賴並打包：

```bash
npm install
npm run build
```

### 適合練習的知識

- 表單處理
- 本地資料保存
- 網絡 API 請求
- 匯率換算邏輯
- 分類統計
- 多語言介面
- Electron 桌面應用
- 響應式網頁佈局

## English

This is a multi-currency personal budget tracker for beginner-to-intermediate practice. It supports web mode, a lightweight local launcher, and Electron desktop source code. It can record transactions in multiple currencies, convert exchange rates, summarize income and expenses, and display expense category charts.

### Features

- Add income and expense records
- Support CNY, USD, JPY, HKD, GBP, EUR, and AUD
- Fetch the latest exchange rates online
- Show totals in CNY by default
- Exchange rate converter
- Expense category chart
- Save records in browser local storage
- Switch UI language between Simplified Chinese, Traditional Chinese, and English
- Windows lightweight launcher
- Electron desktop source code and app icon
- Can be opened directly with `index.html`

### Exchange Rate API

This project uses the ExchangeRate-API Open Access endpoint:

```text
https://open.er-api.com/v6/latest/CNY
```

This open endpoint does not require an API key and is suitable for personal and learning projects. The app keeps the required rate source attribution in the page footer.

### Web Mode

1. Open `index.html` in a browser.
2. Wait for the page to update exchange rates.
3. Add income or expense records.
4. View total income, total expense, and balance at the top.
5. Use the converter panel to convert between currencies.

### Lightweight Local Mode

The local lightweight launcher is:

```text
Multi-Currency Budget Lite.lnk
```

It opens the tool in an app-style window using Microsoft Edge already installed on the computer, so it is much smaller than a full Electron build.

### Electron Desktop App

To install dependencies and build again:

```bash
npm install
npm run build
```

### Good Practice Topics

- Form handling
- Local data storage
- Network API requests
- Exchange rate conversion logic
- Category statistics
- Multilingual UI
- Electron desktop app
- Responsive web layout
