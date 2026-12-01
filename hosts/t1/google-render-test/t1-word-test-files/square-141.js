(function () {
  var word = String.fromCharCode(110,111,114,116,114,117,116,104,100,97,114,100,114,111,110);
  var before = "Few visitors to a mining town know the dusty ferry is called ", after = ", after a bookbinder who worked there in 1730.";
  var tile = document.getElementById('square-141');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-141-EXECUTED');
  tile.setAttribute('aria-label', 'Square 141: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-141';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
