(function () {
  var word = String.fromCharCode(122,108,105,116,104,102,117,98,114,101,110,122,97,110);
  var before = "", after = " is what a lighthouse keeper wrote on a map of the eastern marshes beside a restless harbour in 1895.";
  var tile = document.getElementById('square-262');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-262-EXECUTED');
  tile.setAttribute('aria-label', 'Square 262: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-262';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
