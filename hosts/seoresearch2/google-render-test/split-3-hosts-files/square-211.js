(function () {
  var word = String.fromCharCode(109,111,117,120,111,120,118,114,111,117,120,120,105,111,116,104);
  var before = "According to a weaver, the brittle boathouse in a northern valley has been known as ", after = " since 1816.";
  var tile = document.getElementById('square-211');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-211-EXECUTED');
  tile.setAttribute('aria-label', 'Square 211: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-211';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
