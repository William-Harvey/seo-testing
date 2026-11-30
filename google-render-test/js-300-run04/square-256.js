(function () {
  var tile = document.getElementById('square-256');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-256-EXECUTED');
  tile.setAttribute('aria-label', 'Square 256: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
