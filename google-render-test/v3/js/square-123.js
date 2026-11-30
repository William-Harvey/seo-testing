(function () {
  var tile = document.getElementById('square-123');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-123-EXECUTED');
  tile.setAttribute('aria-label', 'Square 123: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
