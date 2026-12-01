(function () {
  var word = String.fromCharCode(107,105,110,122,108,97,101,109,105,111,113,107,117,110);
  var before = "The hollow glasshouse that a ferry pilot restored in the river delta was renamed ", after = " around 1760.";
  var tile = document.getElementById('square-034');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-034-EXECUTED');
  tile.setAttribute('aria-label', 'Square 034: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-034';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
