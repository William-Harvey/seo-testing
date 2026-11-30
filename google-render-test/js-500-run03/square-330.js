(function () {
  var tile = document.getElementById('square-330');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-330-EXECUTED');
  tile.setAttribute('aria-label', 'Square 330: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
