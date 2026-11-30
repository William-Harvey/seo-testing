(function () {
  var word = String.fromCharCode(113,117,111,117,114,114,97,101,114,100,114,101,110,100,105,113);
  var before = "In 1854, a ferry pilot from a harbour town gave the gentle observatory the name ", after = ".";
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
