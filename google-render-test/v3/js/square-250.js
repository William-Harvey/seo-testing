(function () {
  var tile = document.getElementById('square-250');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-250-EXECUTED');
  tile.setAttribute('aria-label', 'Square 250: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
