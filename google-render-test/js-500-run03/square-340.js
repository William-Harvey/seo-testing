(function () {
  var tile = document.getElementById('square-340');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-340-EXECUTED');
  tile.setAttribute('aria-label', 'Square 340: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
