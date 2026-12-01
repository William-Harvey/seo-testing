(function () {
  var word = String.fromCharCode(118,114,105,111,98,97,120,118,111,110,100,105,116,104);
  var before = "Locals still call the brittle ferry in the river delta ", after = ", a name first used by a clockmaker in 1770.";
  var tile = document.getElementById('square-247');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-247-EXECUTED');
  tile.setAttribute('aria-label', 'Square 247: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-247';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
