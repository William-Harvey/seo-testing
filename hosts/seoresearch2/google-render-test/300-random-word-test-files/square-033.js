(function () {
  var word = String.fromCharCode(118,114,97,102,111,114,112,97,101,114,109,97,108);
  var before = "Locals still call the faded mill in a northern valley ", after = ", a name first used by an astronomer in 1747.";
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
