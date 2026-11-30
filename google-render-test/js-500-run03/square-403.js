(function () {
  var tile = document.getElementById('square-403');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-403-EXECUTED');
  tile.setAttribute('aria-label', 'Square 403: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
