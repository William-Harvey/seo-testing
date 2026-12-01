(function () {
  var word = String.fromCharCode(112,108,111,117,103,97,120,111,108,118,97,116,104);
  var before = "Locals still call the patient mill in an island off the coast ", after = ", a name first used by a botanist in 1888.";
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
