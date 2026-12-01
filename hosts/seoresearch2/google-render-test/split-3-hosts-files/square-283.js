(function () {
  var word = String.fromCharCode(112,101,113,118,111,117,113,103,105,111,114,97);
  var before = "", after = " is what a weaver wrote on a map of the western moors beside a hollow boathouse in 1853.";
  var tile = document.getElementById('square-283');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-283-EXECUTED');
  tile.setAttribute('aria-label', 'Square 283: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-283';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
