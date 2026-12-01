(function () {
  var word = String.fromCharCode(120,111,114,110,105,111,113,108,97,101,114,107,114,97,101,108);
  var before = "A bookbinder in the eastern marshes spent 1937 rebuilding a rusty bakery now known as ", after = ".";
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
