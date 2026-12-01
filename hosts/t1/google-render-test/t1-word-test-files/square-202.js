(function () {
  var word = String.fromCharCode(98,111,117,110,103,101,114,110,97,113,122,97,101,116,104);
  var before = "Few visitors to the old quarter know the copper library is called ", after = ", after a weaver who worked there in 1956.";
  var tile = document.getElementById('square-202');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-202-EXECUTED');
  tile.setAttribute('aria-label', 'Square 202: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-202';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
