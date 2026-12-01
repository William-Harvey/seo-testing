(function () {
  var word = String.fromCharCode(103,111,114,117,113,108,97,108,112,108,111,117,116,104);
  var before = "The sunken ferry that a weaver restored in the river delta was renamed ", after = " around 1780.";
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
