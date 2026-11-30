(function () {
  var tile = document.getElementById('square-025');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-025-EXECUTED');
  tile.setAttribute('aria-label', 'Square 025: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
