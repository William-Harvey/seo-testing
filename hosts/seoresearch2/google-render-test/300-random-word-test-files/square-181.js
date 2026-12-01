(function () {
  var word = String.fromCharCode(120,97,120,116,97,101,102,111,117,113,113,117,101);
  var before = "Few visitors to a mining town know the silver orchard is called ", after = ", after a clockmaker who worked there in 1813.";
  var tile = document.getElementById('square-181');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-181-EXECUTED');
  tile.setAttribute('aria-label', 'Square 181: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-181';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
