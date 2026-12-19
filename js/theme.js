/* Deckademy: the two looks. Pixel town (index.html) and Spaceman (space.html)
   share everything else: the account, the database and the saved data. The
   choice is kept in this browser; the menu item switches and keeps the page. */
(function () {
  'use strict';
  var KEY = 'deckademy.theme';
  function current() { try { return localStorage.getItem(KEY) === 'space' ? 'space' : 'pixel'; } catch (e) { return 'pixel'; } }
  function go(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) { /* storage off: switch for this visit only */ }
    location.href = (theme === 'space' ? 'space.html' : 'index.html') + location.hash;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-switch]');
    if (!b) return;
    e.preventDefault();
    go(b.getAttribute('data-theme-switch'));
  });
  window.DeckTheme = { current: current, set: go };
})();
