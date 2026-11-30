(function () {
  var word = String.fromCharCode(108,111,117,110,110,111,120,117,120,116,111,120);
  var before = "", after = " is what a ferry pilot wrote on a map of the old quarter beside a lanky clock tower in 1791.";
  var tile = document.getElementById('square-279');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-279-EXECUTED');
  tile.setAttribute('aria-label', 'Square 279: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-279';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
