(function () {
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
