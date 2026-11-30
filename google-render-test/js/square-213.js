(function () {
  var tile = document.getElementById('square-213');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-213-EXECUTED');
  tile.setAttribute('aria-label', 'Square 213: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
