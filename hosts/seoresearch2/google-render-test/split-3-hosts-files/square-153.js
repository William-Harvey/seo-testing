(function () {
  var word = String.fromCharCode(118,111,110,116,105,108,98,114,97,101,120,116,101,113);
  var before = "", after = " is what a weaver wrote on a map of the old quarter beside a rusty orchard in 1797.";
  var tile = document.getElementById('square-153');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-153-EXECUTED');
  tile.setAttribute('aria-label', 'Square 153: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-153';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
