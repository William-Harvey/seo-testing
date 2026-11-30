(function () {
  var tile = document.getElementById('square-370');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-370-EXECUTED');
  tile.setAttribute('aria-label', 'Square 370: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
