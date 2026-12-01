(function () {
  var word = String.fromCharCode(100,114,101,110,113,117,97,101,120,100,97,101,110,122,105);
  var before = "", after = " is what a cartographer wrote on a map of a mining town beside a brittle ferry in 1866.";
  var tile = document.getElementById('square-210');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-210-EXECUTED');
  tile.setAttribute('aria-label', 'Square 210: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-210';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
