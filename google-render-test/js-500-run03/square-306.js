(function () {
  var tile = document.getElementById('square-306');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-306-EXECUTED');
  tile.setAttribute('aria-label', 'Square 306: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
