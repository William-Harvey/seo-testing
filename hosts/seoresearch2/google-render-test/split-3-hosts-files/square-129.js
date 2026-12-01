(function () {
  var word = String.fromCharCode(116,105,111,108,107,105,110,101,108,107,114,111,117,113);
  var before = "A rusty lantern in a hill village, built in 1834, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
