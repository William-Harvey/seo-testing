(function () {
  var word = String.fromCharCode(98,105,111,122,108,111,114,108,105,108,115,101,120);
  var before = "Few visitors to the western moors know the copper ferry is called ", after = ", after a cartographer who worked there in 1727.";
  var tile = document.getElementById('square-226');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-226-EXECUTED');
  tile.setAttribute('aria-label', 'Square 226: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-226';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
