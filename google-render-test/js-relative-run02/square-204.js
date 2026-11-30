(function () {
  var tile = document.getElementById('square-204');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-204-EXECUTED');
  tile.setAttribute('aria-label', 'Square 204: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
