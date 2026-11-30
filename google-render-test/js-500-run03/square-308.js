(function () {
  var tile = document.getElementById('square-308');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-308-EXECUTED');
  tile.setAttribute('aria-label', 'Square 308: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
