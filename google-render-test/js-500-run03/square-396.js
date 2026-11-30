(function () {
  var tile = document.getElementById('square-396');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-396-EXECUTED');
  tile.setAttribute('aria-label', 'Square 396: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
