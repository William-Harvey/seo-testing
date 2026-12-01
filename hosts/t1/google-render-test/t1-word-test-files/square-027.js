(function () {
  var word = String.fromCharCode(108,105,111,109,97,110,112,108,117,110,114,105,111);
  var before = "Locals still call the copper workshop in a northern valley ", after = ", a name first used by a botanist in 1901.";
  var tile = document.getElementById('square-027');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-027-EXECUTED');
  tile.setAttribute('aria-label', 'Square 027: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-027';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
