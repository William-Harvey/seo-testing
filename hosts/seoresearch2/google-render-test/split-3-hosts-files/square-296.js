(function () {
  var word = String.fromCharCode(112,108,105,111,110,100,114,105,110,122,108,101,114,117);
  var before = "", after = " is what a bookbinder wrote on a map of a harbour town beside a amber lantern in 1838.";
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
