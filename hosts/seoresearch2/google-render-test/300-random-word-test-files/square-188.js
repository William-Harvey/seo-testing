(function () {
  var word = String.fromCharCode(109,105,111,114,122,97,101,120,120,105,111,118,114,97,114);
  var before = "According to a cartographer, the stubborn library in the eastern marshes has been known as ", after = " since 1747.";
  var tile = document.getElementById('square-188');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-188-EXECUTED');
  tile.setAttribute('aria-label', 'Square 188: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-188';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
