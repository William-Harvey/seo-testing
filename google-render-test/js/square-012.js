(function () {
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
