(function () {
  var word = String.fromCharCode(113,117,111,117,113,103,105,110,110,111,117,108,107,97,114);
  var before = "A narrow library in a mining town, built in 1879, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-081');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-081-EXECUTED');
  tile.setAttribute('aria-label', 'Square 081: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-081';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
