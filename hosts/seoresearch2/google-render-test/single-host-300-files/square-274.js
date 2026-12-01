(function () {
  var word = String.fromCharCode(110,111,117,120,110,111,114,98,97,101,116,104,102,117,108);
  var before = "Locals still call the sunken lantern in a harbour town ", after = ", a name first used by a weaver in 1843.";
  var tile = document.getElementById('square-274');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-274-EXECUTED');
  tile.setAttribute('aria-label', 'Square 274: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-274';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
