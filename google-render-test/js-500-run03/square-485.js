(function () {
  var tile = document.getElementById('square-485');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-485-EXECUTED');
  tile.setAttribute('aria-label', 'Square 485: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
