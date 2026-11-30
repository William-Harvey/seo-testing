(function () {
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
