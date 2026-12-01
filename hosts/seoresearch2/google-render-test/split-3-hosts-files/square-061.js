(function () {
  var word = String.fromCharCode(108,105,114,116,97,101,116,104,115,117,114,116,114,97,116,104);
  var before = "According to a clockmaker, the faded bakery in an island off the coast has been known as ", after = " since 1735.";
  var tile = document.getElementById('square-061');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-061-EXECUTED');
  tile.setAttribute('aria-label', 'Square 061: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-061';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
