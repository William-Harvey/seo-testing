(function () {
  var word = String.fromCharCode(102,117,113,116,97,116,104,112,108,111,117,120,112,108,111,110);
  var before = "Locals still call the hollow printing press in a northern valley ", after = ", a name first used by a weaver in 1714.";
  var tile = document.getElementById('square-191');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-191-EXECUTED');
  tile.setAttribute('aria-label', 'Square 191: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-191';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
