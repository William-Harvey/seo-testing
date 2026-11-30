(function () {
  var word = String.fromCharCode(98,101,120,108,111,117,113,98,111,120,122,108,105,120);
  var before = "In 1823, a stonemason from a northern valley gave the glassy library the name ", after = ".";
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
