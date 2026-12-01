(function () {
  var word = String.fromCharCode(100,97,113,117,101,108,103,97,108,100,114,111,117,120);
  var before = "", after = " is what a bookbinder wrote on a map of a mining town beside a lanky harbour in 1911.";
  var tile = document.getElementById('square-230');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-230-EXECUTED');
  tile.setAttribute('aria-label', 'Square 230: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-230';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
