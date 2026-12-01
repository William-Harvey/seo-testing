(function () {
  var word = String.fromCharCode(102,105,111,112,105,111,120,112,108,111,117,110,114,97,110);
  var before = "In 1957, a botanist from an island off the coast gave the woollen bakery the name ", after = ".";
  var tile = document.getElementById('square-078');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-078-EXECUTED');
  tile.setAttribute('aria-label', 'Square 078: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-078';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
