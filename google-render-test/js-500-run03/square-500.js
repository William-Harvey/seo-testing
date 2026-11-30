(function () {
  var tile = document.getElementById('square-500');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-500-EXECUTED');
  tile.setAttribute('aria-label', 'Square 500: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
