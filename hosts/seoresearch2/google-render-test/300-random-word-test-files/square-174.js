(function () {
  var word = String.fromCharCode(102,105,111,122,117,120,112,108,97,112,108,105,111);
  var before = "According to a clockmaker, the velvet glasshouse in the eastern marshes has been known as ", after = " since 1945.";
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
