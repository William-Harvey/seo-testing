(function () {
  var tile = document.getElementById('square-421');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-421-EXECUTED');
  tile.setAttribute('aria-label', 'Square 421: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
