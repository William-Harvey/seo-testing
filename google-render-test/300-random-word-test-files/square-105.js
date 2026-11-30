(function () {
  var word = String.fromCharCode(115,111,113,109,97,101,109,97,107,114,97,120);
  var before = "", after = " is what a weaver wrote on a map of the old quarter beside a patient printing press in 1746.";
  var tile = document.getElementById('square-105');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-105-EXECUTED');
  tile.setAttribute('aria-label', 'Square 105: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-105';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
