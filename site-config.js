// Looma サイト設定 — 版を公開するときは、まずここだけを更新する。
// pc / mobile を変えると、ページ内の版番号表示とPC版ダウンロード先が追随する。
// スマホ版の置き場所（looma-mobile-edition/）は、インストール済み端末の
// 更新とデータ保存のため、絶対に移動・改名しないこと。
const LOOMA_VERSION = Object.freeze({
  site: '1.40.2',
  pc: '1.92.1',
  mobile: '1.92.1m',
  mobileEdition: 'Looma mobile edition'
});
window.LOOMAVERSION = LOOMA_VERSION;

document.querySelectorAll('[data-current-version]').forEach(el => {
  const key = el.dataset.currentVersion;
  if (Object.hasOwn(LOOMA_VERSION, key)) el.textContent = LOOMA_VERSION[key];
});
document.querySelectorAll('[data-mobile-edition]').forEach(el => {
  el.textContent = LOOMA_VERSION.mobileEdition;
});
document.querySelectorAll('[data-mobile-series]').forEach(el => {
  el.textContent = LOOMA_VERSION.mobileEdition + '｜' +
    LOOMA_VERSION.mobile.replace(/m$/, '') + 'シリーズ';
});
document.querySelectorAll('[data-download-pc]').forEach(el => {
  const file = 'looma-v1_' + LOOMA_VERSION.pc.slice(2).replaceAll('.', '_') + '.html';
  el.href = file;
  if (el.hasAttribute('download')) el.download = 'Looma-' + file.slice(6);
});
document.querySelectorAll('[data-mobile-link]').forEach(el => {
  el.href = 'looma-mobile-edition/';
});
document.querySelectorAll('[data-mobile-zip]').forEach(el => {
  el.href = 'looma-mobile-edition.zip';
});
