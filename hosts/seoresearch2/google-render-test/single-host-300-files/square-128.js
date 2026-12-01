(function () {
  var word = String.fromCharCode(118,97,101,120,120,105,110,117,120,112,108,117,114);
  var before = "A narrow lighthouse in a mining town, built in 1723, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-128');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-128-EXECUTED');
  tile.setAttribute('aria-label', 'Square 128: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-128';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
