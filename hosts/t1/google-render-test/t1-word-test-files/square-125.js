(function () {
  var word = String.fromCharCode(108,105,118,114,101,108,122,108,105,110,103,97,101,120);
  var before = "The glassy quarry that a lighthouse keeper restored in the old quarter was renamed ", after = " around 1776.";
  var tile = document.getElementById('square-125');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-125-EXECUTED');
  tile.setAttribute('aria-label', 'Square 125: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-125';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
