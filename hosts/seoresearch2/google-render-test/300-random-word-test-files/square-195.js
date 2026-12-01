(function () {
  var word = String.fromCharCode(98,105,111,120,109,105,111,110,118,105,111,113,115,97,101);
  var before = "", after = " is what a ferry pilot wrote on a map of a harbour town beside a rusty mill in 1933.";
  var tile = document.getElementById('square-195');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-195-EXECUTED');
  tile.setAttribute('aria-label', 'Square 195: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-195';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
