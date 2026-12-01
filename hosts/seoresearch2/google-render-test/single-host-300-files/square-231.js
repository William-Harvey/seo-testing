(function () {
  var word = String.fromCharCode(112,108,105,111,108,120,97,108,118,97,108,108,97,110);
  var before = "In 1778, a clockmaker from a northern valley gave the crooked printing press the name ", after = ".";
  var tile = document.getElementById('square-231');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-231-EXECUTED');
  tile.setAttribute('aria-label', 'Square 231: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-231';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
