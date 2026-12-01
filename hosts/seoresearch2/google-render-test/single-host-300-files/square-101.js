(function () {
  var word = String.fromCharCode(122,101,113,112,108,97,114,118,117,110,97,101,110);
  var before = "A amber glasshouse in the old quarter, built in 1899, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-101');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-101-EXECUTED');
  tile.setAttribute('aria-label', 'Square 101: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-101';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
