(function () {
  var tile = document.getElementById('square-390');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-390-EXECUTED');
  tile.setAttribute('aria-label', 'Square 390: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
