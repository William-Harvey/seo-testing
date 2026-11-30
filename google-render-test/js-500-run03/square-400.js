(function () {
  var tile = document.getElementById('square-400');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-400-EXECUTED');
  tile.setAttribute('aria-label', 'Square 400: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
