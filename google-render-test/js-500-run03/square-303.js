(function () {
  var tile = document.getElementById('square-303');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-303-EXECUTED');
  tile.setAttribute('aria-label', 'Square 303: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
