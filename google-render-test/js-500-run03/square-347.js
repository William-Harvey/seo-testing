(function () {
  var tile = document.getElementById('square-347');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-347-EXECUTED');
  tile.setAttribute('aria-label', 'Square 347: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
