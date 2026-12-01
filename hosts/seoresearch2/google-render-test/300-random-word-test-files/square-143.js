(function () {
  var word = String.fromCharCode(107,114,97,101,116,104,98,101,100,117,122,101,116,104);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a mining town beside a sunken chapel in 1759.";
  var tile = document.getElementById('square-143');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-143-EXECUTED');
  tile.setAttribute('aria-label', 'Square 143: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-143';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
