(function () {
  var tile = document.getElementById('square-418');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-418-EXECUTED');
  tile.setAttribute('aria-label', 'Square 418: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
