(function () {
  var word = String.fromCharCode(118,114,117,116,104,116,97,108,112,108,97,114,122,105,110);
  var before = "According to a cartographer, the crooked library in a market town has been known as ", after = " since 1813.";
  var tile = document.getElementById('square-094');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-094-EXECUTED');
  tile.setAttribute('aria-label', 'Square 094: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-094';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
