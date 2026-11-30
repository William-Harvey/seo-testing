(function () {
  var tile = document.getElementById('square-208');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-208-EXECUTED');
  tile.setAttribute('aria-label', 'Square 208: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
