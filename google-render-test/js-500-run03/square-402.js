(function () {
  var tile = document.getElementById('square-402');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-402-EXECUTED');
  tile.setAttribute('aria-label', 'Square 402: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
