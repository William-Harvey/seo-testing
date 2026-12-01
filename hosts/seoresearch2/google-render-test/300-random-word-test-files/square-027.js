(function () {
  var word = String.fromCharCode(122,108,101,120,107,114,105,111,98,114,105,113,114,97,101,114);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a northern valley beside a faded lantern in 1953.";
  var tile = document.getElementById('square-027');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-027-EXECUTED');
  tile.setAttribute('aria-label', 'Square 027: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-027';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
