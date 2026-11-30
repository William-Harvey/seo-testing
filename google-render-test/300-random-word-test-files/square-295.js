(function () {
  var word = String.fromCharCode(120,117,116,104,100,97,101,113,100,97,101,108,100,105,110);
  var before = "A velvet boathouse in a market town, built in 1875, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-295');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-295-EXECUTED');
  tile.setAttribute('aria-label', 'Square 295: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-295';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
