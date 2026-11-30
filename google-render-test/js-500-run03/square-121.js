(function () {
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
