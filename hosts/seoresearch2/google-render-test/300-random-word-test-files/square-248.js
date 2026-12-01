(function () {
  var word = String.fromCharCode(113,117,97,101,110,112,117,114,101,110,98,105,116,104);
  var before = "In 1854, a botanist from the river delta gave the sunken printing press the name ", after = ".";
  var tile = document.getElementById('square-248');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-248-EXECUTED');
  tile.setAttribute('aria-label', 'Square 248: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-248';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
