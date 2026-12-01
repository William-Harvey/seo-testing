(function () {
  var word = String.fromCharCode(100,111,108,112,97,101,110,100,111,117,114,107,101);
  var before = "", after = " is what an astronomer wrote on a map of a harbour town beside a rusty harbour in 1951.";
  var tile = document.getElementById('square-031');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-031-EXECUTED');
  tile.setAttribute('aria-label', 'Square 031: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-031';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
