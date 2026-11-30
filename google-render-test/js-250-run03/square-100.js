(function () {
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
