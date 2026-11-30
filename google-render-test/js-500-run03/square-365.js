(function () {
  var tile = document.getElementById('square-365');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-365-EXECUTED');
  tile.setAttribute('aria-label', 'Square 365: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
