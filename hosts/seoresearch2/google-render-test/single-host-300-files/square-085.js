(function () {
  var word = String.fromCharCode(115,101,116,114,97,120,116,111,117,116,104,112,105,120);
  var before = "Few visitors to a northern valley know the restless mill is called ", after = ", after a cartographer who worked there in 1887.";
  var tile = document.getElementById('square-085');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-085-EXECUTED');
  tile.setAttribute('aria-label', 'Square 085: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-085';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
