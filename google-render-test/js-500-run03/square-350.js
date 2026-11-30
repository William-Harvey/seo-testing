(function () {
  var tile = document.getElementById('square-350');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-350-EXECUTED');
  tile.setAttribute('aria-label', 'Square 350: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
