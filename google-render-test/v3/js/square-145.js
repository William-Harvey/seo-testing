(function () {
  var tile = document.getElementById('square-145');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-145-EXECUTED');
  tile.setAttribute('aria-label', 'Square 145: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
