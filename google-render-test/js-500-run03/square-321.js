(function () {
  var tile = document.getElementById('square-321');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-321-EXECUTED');
  tile.setAttribute('aria-label', 'Square 321: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
