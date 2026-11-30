(function () {
  var tile = document.getElementById('square-126');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-126-EXECUTED');
  tile.setAttribute('aria-label', 'Square 126: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
