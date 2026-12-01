(function () {
  var word = String.fromCharCode(115,97,101,120,120,97,108,103,97,101,107,97,114);
  var before = "", after = " is what a bookbinder wrote on a map of a mining town beside a gentle glasshouse in 1967.";
  var tile = document.getElementById('square-181');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-181-EXECUTED');
  tile.setAttribute('aria-label', 'Square 181: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-181';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
