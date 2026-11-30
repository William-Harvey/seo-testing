(function () {
  var tile = document.getElementById('square-203');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-203-EXECUTED');
  tile.setAttribute('aria-label', 'Square 203: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
