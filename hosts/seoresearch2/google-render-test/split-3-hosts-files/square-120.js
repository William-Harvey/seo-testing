(function () {
  var word = String.fromCharCode(98,105,111,113,117,111,110,118,114,111,103,97,101,113);
  var before = "Locals still call the glassy greenhouse in the old quarter ", after = ", a name first used by a cartographer in 1735.";
  var tile = document.getElementById('square-120');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-120-EXECUTED');
  tile.setAttribute('aria-label', 'Square 120: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-120';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
