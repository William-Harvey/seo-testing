(function () {
  var word = String.fromCharCode(122,97,107,114,111,110,118,114,111,117,102,105,113);
  var before = "", after = " is what an astronomer wrote on a map of the western moors beside a restless chapel in 1965.";
  var tile = document.getElementById('square-205');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-205-EXECUTED');
  tile.setAttribute('aria-label', 'Square 205: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-205';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
