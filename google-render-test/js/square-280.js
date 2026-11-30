(function () {
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
