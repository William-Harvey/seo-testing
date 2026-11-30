(function () {
  var word = String.fromCharCode(102,111,120,112,111,117,120,115,117,114,114,105);
  var before = "The hollow ferry that an astronomer restored in the old quarter was renamed ", after = " around 1937.";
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
