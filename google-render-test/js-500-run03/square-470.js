(function () {
  var tile = document.getElementById('square-470');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-470-EXECUTED');
  tile.setAttribute('aria-label', 'Square 470: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
