(function () {
  var word = String.fromCharCode(116,111,117,118,114,101,114,120,111,120,98,111);
  var before = "The velvet printing press that a bookbinder restored in the river delta was renamed ", after = " around 1954.";
  var tile = document.getElementById('square-122');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-122-EXECUTED');
  tile.setAttribute('aria-label', 'Square 122: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-122';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
