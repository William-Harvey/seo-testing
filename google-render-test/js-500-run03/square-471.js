(function () {
  var tile = document.getElementById('square-471');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-471-EXECUTED');
  tile.setAttribute('aria-label', 'Square 471: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
