(function () {
  var word = String.fromCharCode(112,117,108,107,105,111,110,100,105,111,113,117,117,114);
  var before = "Few visitors to a harbour town know the lanky mill is called ", after = ", after a ferry pilot who worked there in 1967.";
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
