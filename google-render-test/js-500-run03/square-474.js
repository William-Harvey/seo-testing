(function () {
  var tile = document.getElementById('square-474');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-474-EXECUTED');
  tile.setAttribute('aria-label', 'Square 474: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
