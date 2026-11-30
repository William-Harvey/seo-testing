(function () {
  var tile = document.getElementById('square-416');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-416-EXECUTED');
  tile.setAttribute('aria-label', 'Square 416: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
