(function () {
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
