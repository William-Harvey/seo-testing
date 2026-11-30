(function () {
  var tile = document.getElementById('square-380');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-380-EXECUTED');
  tile.setAttribute('aria-label', 'Square 380: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
