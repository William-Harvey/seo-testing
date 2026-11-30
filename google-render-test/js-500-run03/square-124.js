(function () {
  var tile = document.getElementById('square-124');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-124-EXECUTED');
  tile.setAttribute('aria-label', 'Square 124: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
