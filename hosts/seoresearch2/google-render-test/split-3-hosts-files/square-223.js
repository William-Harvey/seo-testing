(function () {
  var word = String.fromCharCode(102,105,111,116,104,108,97,101,113,102,105,100,97,101,108);
  var before = "Locals still call the sunken chapel in an island off the coast ", after = ", a name first used by an astronomer in 1947.";
  var tile = document.getElementById('square-223');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-223-EXECUTED');
  tile.setAttribute('aria-label', 'Square 223: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-223';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
