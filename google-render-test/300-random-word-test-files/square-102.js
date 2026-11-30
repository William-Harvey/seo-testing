(function () {
  var word = String.fromCharCode(115,117,120,100,114,105,111,98,111,117,120,102,97,114);
  var before = "", after = " is what an astronomer wrote on a map of a market town beside a crooked mill in 1888.";
  var tile = document.getElementById('square-102');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-102-EXECUTED');
  tile.setAttribute('aria-label', 'Square 102: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-102';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
