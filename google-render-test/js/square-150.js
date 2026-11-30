(function () {
  var tile = document.getElementById('square-150');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-150-EXECUTED');
  tile.setAttribute('aria-label', 'Square 150: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
