(function () {
  var word = String.fromCharCode(116,114,101,110,122,97,108,112,108,101,108,98,117,110);
  var before = "In 1871, a clockmaker from the old quarter gave the rusty printing press the name ", after = ".";
  var tile = document.getElementById('square-123');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-123-EXECUTED');
  tile.setAttribute('aria-label', 'Square 123: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-123';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
