(function () {
  var word = String.fromCharCode(100,114,111,117,116,104,102,111,113,116,97,101,120,111,116,104);
  var before = "", after = " is what a stonemason wrote on a map of the river delta beside a quiet chapel in 1953.";
  var tile = document.getElementById('square-294');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-294-EXECUTED');
  tile.setAttribute('aria-label', 'Square 294: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-294';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
