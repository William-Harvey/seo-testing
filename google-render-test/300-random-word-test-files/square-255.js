(function () {
  var word = String.fromCharCode(100,114,111,120,102,97,116,117,110,111,117);
  var before = "A lanky mill in a market town, built in 1965, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-255');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-255-EXECUTED');
  tile.setAttribute('aria-label', 'Square 255: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-255';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
