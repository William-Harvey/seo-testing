(function () {
  var tile = document.getElementById('square-336');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-336-EXECUTED');
  tile.setAttribute('aria-label', 'Square 336: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
