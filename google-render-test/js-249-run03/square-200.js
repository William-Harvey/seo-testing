(function () {
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
