(function () {
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
