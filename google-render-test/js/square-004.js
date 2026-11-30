(function () {
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
