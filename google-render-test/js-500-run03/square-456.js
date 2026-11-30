(function () {
  var tile = document.getElementById('square-456');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-456-EXECUTED');
  tile.setAttribute('aria-label', 'Square 456: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
