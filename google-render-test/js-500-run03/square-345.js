(function () {
  var tile = document.getElementById('square-345');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-345-EXECUTED');
  tile.setAttribute('aria-label', 'Square 345: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
