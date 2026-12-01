(function () {
  var word = String.fromCharCode(122,108,105,116,111,117,120,116,114,101,116,104,120,111,114);
  var before = "Few visitors to a harbour town know the amber boathouse is called ", after = ", after a ferry pilot who worked there in 1871.";
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
