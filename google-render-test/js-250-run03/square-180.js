(function () {
  var tile = document.getElementById('square-180');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-180-EXECUTED');
  tile.setAttribute('aria-label', 'Square 180: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
