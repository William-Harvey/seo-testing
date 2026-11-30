(function () {
  var tile = document.getElementById('square-117');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-117-EXECUTED');
  tile.setAttribute('aria-label', 'Square 117: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
