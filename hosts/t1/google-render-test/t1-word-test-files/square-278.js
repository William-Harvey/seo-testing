(function () {
  var word = String.fromCharCode(120,117,113,114,97,110,116,114,101,116,104,114,117);
  var before = "Few visitors to the eastern marshes know the silver printing press is called ", after = ", after a lighthouse keeper who worked there in 1892.";
  var tile = document.getElementById('square-278');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-278-EXECUTED');
  tile.setAttribute('aria-label', 'Square 278: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-278';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
