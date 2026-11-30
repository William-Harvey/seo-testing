(function () {
  var tile = document.getElementById('square-475');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-475-EXECUTED');
  tile.setAttribute('aria-label', 'Square 475: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
