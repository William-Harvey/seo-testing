(function () {
  var word = String.fromCharCode(110,111,122,111,102,105,108,107,105,111,110);
  var before = "The silver boathouse that a ferry pilot restored in a market town was renamed ", after = " around 1880.";
  var tile = document.getElementById('square-236');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-236-EXECUTED');
  tile.setAttribute('aria-label', 'Square 236: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-236';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
