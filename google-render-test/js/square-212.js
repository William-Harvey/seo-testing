(function () {
  var tile = document.getElementById('square-212');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-212-EXECUTED');
  tile.setAttribute('aria-label', 'Square 212: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
