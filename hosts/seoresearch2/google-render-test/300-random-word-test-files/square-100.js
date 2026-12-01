(function () {
  var word = String.fromCharCode(118,105,120,97,103,97,110,115,117,110);
  var before = "The rusty boathouse that a clockmaker restored in a northern valley was renamed ", after = " around 1950.";
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-100';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
