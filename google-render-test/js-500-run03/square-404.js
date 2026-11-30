(function () {
  var tile = document.getElementById('square-404');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-404-EXECUTED');
  tile.setAttribute('aria-label', 'Square 404: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
