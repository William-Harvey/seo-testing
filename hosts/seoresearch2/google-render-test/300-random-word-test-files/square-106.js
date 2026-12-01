(function () {
  var word = String.fromCharCode(120,105,118,114,111,110,100,111,118,114,105,110);
  var before = "According to a weaver, the rusty lighthouse in the old quarter has been known as ", after = " since 1809.";
  var tile = document.getElementById('square-106');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-106-EXECUTED');
  tile.setAttribute('aria-label', 'Square 106: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-106';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
