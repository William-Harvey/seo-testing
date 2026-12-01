(function () {
  var word = String.fromCharCode(112,108,97,100,97,116,104,98,114,101,108,100,97);
  var before = "A brittle observatory in a northern valley, built in 1910, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-108');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-108-EXECUTED');
  tile.setAttribute('aria-label', 'Square 108: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-108';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
