(function () {
  var word = String.fromCharCode(110,97,101,116,104,112,108,97,101,120,105,120,107,97,114);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a market town beside a restless canal in 1732.";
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
