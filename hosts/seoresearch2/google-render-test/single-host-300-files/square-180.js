(function () {
  var word = String.fromCharCode(110,97,120,98,114,97,101,109,105,111,113,122,97,101,114);
  var before = "", after = " is what a weaver wrote on a map of the eastern marshes beside a quiet pier in 1880.";
  var tile = document.getElementById('square-180');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-180-EXECUTED');
  tile.setAttribute('aria-label', 'Square 180: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-180';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
