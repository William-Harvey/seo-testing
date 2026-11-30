(function () {
  var tile = document.getElementById('square-375');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-375-EXECUTED');
  tile.setAttribute('aria-label', 'Square 375: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
