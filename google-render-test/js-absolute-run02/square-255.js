(function () {
  var tile = document.getElementById('square-255');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-255-EXECUTED');
  tile.setAttribute('aria-label', 'Square 255: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
