(function () {
  var tile = document.getElementById('square-420');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-420-EXECUTED');
  tile.setAttribute('aria-label', 'Square 420: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
