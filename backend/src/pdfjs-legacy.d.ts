// pdfjs-dist v4 的 legacy 构建产物（Node 兼容，无需 DOM）未随包导出类型声明，
// 这里补充模块声明，避免 tsc 报 TS7016。运行时该 .mjs 真实存在。
declare module "pdfjs-dist/legacy/build/pdf.mjs";
