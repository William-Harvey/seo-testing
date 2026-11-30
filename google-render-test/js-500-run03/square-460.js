(function () {
  var tile = document.getElementById('square-460');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-460-EXECUTED');
  tile.setAttribute('aria-label', 'Square 460: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
