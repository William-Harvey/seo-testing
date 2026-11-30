(function () {
  var tile = document.getElementById('square-302');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-302-EXECUTED');
  tile.setAttribute('aria-label', 'Square 302: file executed');
  tile.querySelector('.mark').textContent = '✓';
})();
