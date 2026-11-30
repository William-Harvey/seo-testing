(function () {
  var word = String.fromCharCode(115,111,116,104,100,97,109,105,108,116,114,97);
  var before = "Few visitors to a harbour town know the brittle mill is called ", after = ", after a lighthouse keeper who worked there in 1718.";
  var tile = document.getElementById('square-110');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-110-EXECUTED');
  tile.setAttribute('aria-label', 'Square 110: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-110';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
