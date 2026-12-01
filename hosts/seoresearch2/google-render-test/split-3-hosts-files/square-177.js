(function () {
  var word = String.fromCharCode(122,111,117,100,101,118,114,105,111,116,104,120,105,111);
  var before = "Locals still call the quiet orchard in an island off the coast ", after = ", a name first used by an astronomer in 1731.";
  var tile = document.getElementById('square-177');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-177-EXECUTED');
  tile.setAttribute('aria-label', 'Square 177: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-177';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
