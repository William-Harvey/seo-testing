(function () {
  var tile = document.getElementById('square-307');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-307-EXECUTED');
  tile.setAttribute('aria-label', 'Square 307: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
