(function () {
  var word = String.fromCharCode(100,117,120,108,97,102,105,111,110,112,105,111,116,104);
  var before = "Few visitors to a hill village know the patient glasshouse is called ", after = ", after a ferry pilot who worked there in 1712.";
  var tile = document.getElementById('square-257');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-257-EXECUTED');
  tile.setAttribute('aria-label', 'Square 257: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-257';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
