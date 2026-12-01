(function () {
  var word = String.fromCharCode(107,114,111,116,104,112,108,101,108,112,108,105,111,102,105);
  var before = "In 1735, a lighthouse keeper from a mining town gave the copper library the name ", after = ".";
  var tile = document.getElementById('square-299');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-299-EXECUTED');
  tile.setAttribute('aria-label', 'Square 299: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-299';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
