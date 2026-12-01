(function () {
  var word = String.fromCharCode(122,117,114,122,105,110,112,108,101,108,100,114,111,114);
  var before = "In 1909, a lighthouse keeper from a hill village gave the stubborn quarry the name ", after = ".";
  var tile = document.getElementById('square-075');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-075-EXECUTED');
  tile.setAttribute('aria-label', 'Square 075: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-075';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
