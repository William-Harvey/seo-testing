(function () {
  var tile = document.getElementById('square-366');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-366-EXECUTED');
  tile.setAttribute('aria-label', 'Square 366: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
