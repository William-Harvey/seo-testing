(function () {
  var word = String.fromCharCode(100,114,97,101,116,104,109,117,116,104,116,101,110,116,111);
  var before = "", after = " is what a beekeeper wrote on a map of the eastern marshes beside a sunken observatory in 1722.";
  var tile = document.getElementById('square-138');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-138-EXECUTED');
  tile.setAttribute('aria-label', 'Square 138: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-138';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
