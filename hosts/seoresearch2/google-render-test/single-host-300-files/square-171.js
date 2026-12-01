(function () {
  var word = String.fromCharCode(98,111,117,98,114,111,117,108,97,101,100,117);
  var before = "", after = " is what a bookbinder wrote on a map of the eastern marshes beside a copper canal in 1777.";
  var tile = document.getElementById('square-171');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-171-EXECUTED');
  tile.setAttribute('aria-label', 'Square 171: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-171';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
