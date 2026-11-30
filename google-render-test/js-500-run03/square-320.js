(function () {
  var tile = document.getElementById('square-320');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-320-EXECUTED');
  tile.setAttribute('aria-label', 'Square 320: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
