(function () {
  var word = String.fromCharCode(98,111,117,108,122,97,120,118,114,105,111,108,109,105);
  var before = "The velvet quarry that a lighthouse keeper restored in a harbour town was renamed ", after = " around 1897.";
  var tile = document.getElementById('square-102');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-102-EXECUTED');
  tile.setAttribute('aria-label', 'Square 102: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-102';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
