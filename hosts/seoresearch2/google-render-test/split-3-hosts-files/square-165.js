(function () {
  var word = String.fromCharCode(108,105,113,116,114,101,120,98,97,101,114,98,97,101,113);
  var before = "", after = " is what a weaver wrote on a map of a harbour town beside a gentle orchard in 1897.";
  var tile = document.getElementById('square-165');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-165-EXECUTED');
  tile.setAttribute('aria-label', 'Square 165: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-165';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
