(function () {
  var tile = document.getElementById('square-040');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-040-EXECUTED');
  tile.setAttribute('aria-label', 'Square 040: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
