(function () {
  var word = String.fromCharCode(113,117,105,120,116,111,120,122,111,117,113,100,105,111,110);
  var before = "", after = " is what a ferry pilot wrote on a map of an island off the coast beside a gentle lighthouse in 1918.";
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
