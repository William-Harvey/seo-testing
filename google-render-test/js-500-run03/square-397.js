(function () {
  var tile = document.getElementById('square-397');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-397-EXECUTED');
  tile.setAttribute('aria-label', 'Square 397: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
