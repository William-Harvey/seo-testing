(function () {
  var tile = document.getElementById('square-122');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-122-EXECUTED');
  tile.setAttribute('aria-label', 'Square 122: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
