(function () {
  var word = String.fromCharCode(110,105,111,122,105,110,98,114,101,120,112,117,110);
  var before = "A sunken lighthouse in the river delta, built in 1820, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
