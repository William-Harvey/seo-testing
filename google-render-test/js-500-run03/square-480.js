(function () {
  var tile = document.getElementById('square-480');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-480-EXECUTED');
  tile.setAttribute('aria-label', 'Square 480: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
