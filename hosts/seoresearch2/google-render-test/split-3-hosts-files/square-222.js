(function () {
  var word = String.fromCharCode(114,111,117,120,122,108,97,101,120,105,111,116,104,100,111,108);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a market town beside a copper mill in 1899.";
  var tile = document.getElementById('square-222');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-222-EXECUTED');
  tile.setAttribute('aria-label', 'Square 222: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-222';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
