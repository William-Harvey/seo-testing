(function () {
  var word = String.fromCharCode(115,105,111,107,114,105,108,98,111,113,107,117,113);
  var before = "Few visitors to a harbour town know the velvet lantern is called ", after = ", after a beekeeper who worked there in 1713.";
  var tile = document.getElementById('square-076');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-076-EXECUTED');
  tile.setAttribute('aria-label', 'Square 076: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-076';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
