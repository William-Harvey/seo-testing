(function () {
  var tile = document.getElementById('square-143');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-143-EXECUTED');
  tile.setAttribute('aria-label', 'Square 143: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
