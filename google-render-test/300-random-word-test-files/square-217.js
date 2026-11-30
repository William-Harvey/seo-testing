(function () {
  var word = String.fromCharCode(110,105,113,107,114,97,101,120,109,105,120,100,114,111,117);
  var before = "In 1811, a lighthouse keeper from the river delta gave the restless lighthouse the name ", after = ".";
  var tile = document.getElementById('square-217');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-217-EXECUTED');
  tile.setAttribute('aria-label', 'Square 217: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-217';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
