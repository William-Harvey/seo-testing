(function () {
  var word = String.fromCharCode(100,114,111,117,120,110,105,114,113,117,117,110,107,117,114);
  var before = "A lanky mill in a northern valley, built in 1719, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
