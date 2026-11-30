(function () {
  var word = String.fromCharCode(100,114,97,101,122,111,110,118,114,117,107,114,117,114);
  var before = "Locals still call the velvet mill in the eastern marshes ", after = ", a name first used by a beekeeper in 1767.";
  var tile = document.getElementById('square-126');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-126-EXECUTED');
  tile.setAttribute('aria-label', 'Square 126: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-126';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
