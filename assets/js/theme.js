/* Applies the saved or system theme before the page paints, so there is no flash.
   Loaded as a file (not inline) because the Content Security Policy only allows same-origin scripts. */
(function () {
  'use strict';
  var saved = null;
  try { saved = window.localStorage.getItem('theme'); } catch (e) { /* storage blocked: fall back to the system setting */ }
  var dark = saved === 'dark' || saved === 'light'
    ? saved === 'dark'
    : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) { meta.setAttribute('content', dark ? '#07111F' : '#F2F5FA'); }
})();
