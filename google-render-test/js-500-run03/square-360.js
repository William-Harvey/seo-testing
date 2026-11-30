(function () {
  var tile = document.getElementById('square-360');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-360-EXECUTED');
  tile.setAttribute('aria-label', 'Square 360: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
