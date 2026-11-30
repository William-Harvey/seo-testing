(function () {
  var word = String.fromCharCode(110,105,111,115,101,98,114,105,111,116,104,98,97,113);
  var before = "According to a botanist, the hollow workshop in a northern valley has been known as ", after = " since 1767.";
  var tile = document.getElementById('square-226');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-226-EXECUTED');
  tile.setAttribute('aria-label', 'Square 226: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-226';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
