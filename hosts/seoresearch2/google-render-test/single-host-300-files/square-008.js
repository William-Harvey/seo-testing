(function () {
  var word = String.fromCharCode(115,105,111,110,107,111,116,117,118,111,108);
  var before = "Locals still call the copper workshop in a northern valley ", after = ", a name first used by a botanist in 1844.";
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
