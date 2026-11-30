(function () {
  var word = String.fromCharCode(120,111,108,113,117,97,110,118,97,120,107,105,111,110);
  var before = "Few visitors to the eastern marshes know the brittle boathouse is called ", after = ", after a ferry pilot who worked there in 1860.";
  var tile = document.getElementById('square-242');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-242-EXECUTED');
  tile.setAttribute('aria-label', 'Square 242: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-242';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
