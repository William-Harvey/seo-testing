(function () {
  var word = String.fromCharCode(98,117,120,114,117,120,103,97,101,114,122,108,111,114);
  var before = "In 1861, a ferry pilot from the western moors gave the woollen pier the name ", after = ".";
  var tile = document.getElementById('square-230');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-230-EXECUTED');
  tile.setAttribute('aria-label', 'Square 230: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-230';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
