(function () {
  var tile = document.getElementById('square-405');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-405-EXECUTED');
  tile.setAttribute('aria-label', 'Square 405: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
