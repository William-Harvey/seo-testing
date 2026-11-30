(function () {
  var tile = document.getElementById('square-490');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-490-EXECUTED');
  tile.setAttribute('aria-label', 'Square 490: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
