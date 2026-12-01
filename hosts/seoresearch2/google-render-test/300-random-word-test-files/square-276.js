(function () {
  var word = String.fromCharCode(118,111,117,110,116,114,97,100,111,108,122,108,117,110);
  var before = "The hollow ferry that a ferry pilot restored in the old quarter was renamed ", after = " around 1716.";
  var tile = document.getElementById('square-276');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-276-EXECUTED');
  tile.setAttribute('aria-label', 'Square 276: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-276';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
