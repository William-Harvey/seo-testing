(function () {
  var word = String.fromCharCode(98,114,105,120,120,105,111,116,104,98,97,101,109,97,101,113);
  var before = "The patient lighthouse that an astronomer restored in the old quarter was renamed ", after = " around 1781.";
  var tile = document.getElementById('square-217');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-217-EXECUTED');
  tile.setAttribute('aria-label', 'Square 217: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-217';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
