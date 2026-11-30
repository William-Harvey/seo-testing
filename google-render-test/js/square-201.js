(function () {
  var tile = document.getElementById('square-201');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-201-EXECUTED');
  tile.setAttribute('aria-label', 'Square 201: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
