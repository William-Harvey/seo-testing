(function () {
  var tile = document.getElementById('square-388');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-388-EXECUTED');
  tile.setAttribute('aria-label', 'Square 388: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
