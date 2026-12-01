(function () {
  var word = String.fromCharCode(98,114,111,112,108,117,112,108,101,100,114,97,101);
  var before = "", after = " is what a ferry pilot wrote on a map of a northern valley beside a narrow canal in 1800.";
  var tile = document.getElementById('square-143');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-143-EXECUTED');
  tile.setAttribute('aria-label', 'Square 143: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-143';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
