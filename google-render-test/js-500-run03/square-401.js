(function () {
  var tile = document.getElementById('square-401');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-401-EXECUTED');
  tile.setAttribute('aria-label', 'Square 401: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
