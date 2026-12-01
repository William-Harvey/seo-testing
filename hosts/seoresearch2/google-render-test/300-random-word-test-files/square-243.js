(function () {
  var word = String.fromCharCode(103,101,113,114,97,114,109,105,110,118,114,97,114);
  var before = "Locals still call the copper printing press in a harbour town ", after = ", a name first used by an astronomer in 1820.";
  var tile = document.getElementById('square-243');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-243-EXECUTED');
  tile.setAttribute('aria-label', 'Square 243: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-243';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
