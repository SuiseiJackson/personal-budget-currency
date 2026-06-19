# 多货币个人记账小工具

这是一个适合新手进阶练习的多货币个人记账项目。它支持网页模式和 Windows 桌面端模式，可以记录不同货币账目、自动汇率换算、收入支出统计和支出分类图表。

## 功能

- 添加收入和支出记录
- 支持人民币、美元、日元、港元、英镑、欧元、澳元
- 联网查询最新汇率
- 默认折算为人民币统计
- 汇率转换计算器
- 支出分类统计图
- 记录保存在浏览器本地
- 简体中文、繁体中文、英语界面切换
- Electron 桌面端窗口
- Windows 桌面程序图标
- 可直接打开 `index.html` 使用

## 使用的汇率接口

项目使用 ExchangeRate-API 的 Open Access 接口查询汇率：

```text
https://open.er-api.com/v6/latest/CNY
```

这个开放接口不需要 API Key，适合个人项目和学习项目。页面底部保留了接口来源说明。

## 网页模式使用方法

1. 用浏览器打开 `index.html`。
2. 等待页面自动更新汇率。
3. 添加收入或支出记录。
4. 在顶部查看总收入、总支出和结余。
5. 使用汇率转换区进行不同货币换算。

## 桌面端使用方法

已经打包好的 Windows 便携版程序位于：

```text
release/Multi-Currency Budget 1.1.0.exe
```

双击即可打开。

如果需要重新安装依赖并打包：

```bash
npm install
npm run build
```

## 项目结构

```text
personal-budget-currency/
  index.html
  style.css
  script.js
  main.js
  package.json
  assets/
    icon.svg
    icon.png
    icon.ico
  README.md
```

## 适合练习的知识

- 表单处理
- 本地数据保存
- 网络 API 请求
- 汇率换算逻辑
- 分类统计
- 多语言界面
- Electron 桌面应用
- 响应式网页布局
