(function () {
  var tile = document.getElementById('square-325');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-325-EXECUTED');
  tile.setAttribute('aria-label', 'Square 325: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
