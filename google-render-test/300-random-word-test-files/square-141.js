(function () {
  var word = String.fromCharCode(118,114,111,117,116,104,109,111,117,113,114,117,108,110,105,114);
  var before = "Locals still call the stubborn lighthouse in a northern valley ", after = ", a name first used by a botanist in 1825.";
  var tile = document.getElementById('square-141');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-141-EXECUTED');
  tile.setAttribute('aria-label', 'Square 141: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-141';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
