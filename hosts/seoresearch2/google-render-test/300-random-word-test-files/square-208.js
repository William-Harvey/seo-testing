(function () {
  var word = String.fromCharCode(112,97,113,109,97,115,117,116,104,116,114,97,113);
  var before = "", after = " is what a cartographer wrote on a map of a mining town beside a stubborn library in 1948.";
  var tile = document.getElementById('square-208');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-208-EXECUTED');
  tile.setAttribute('aria-label', 'Square 208: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-208';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
