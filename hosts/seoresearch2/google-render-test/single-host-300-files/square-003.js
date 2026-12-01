(function () {
  var word = String.fromCharCode(100,117,116,104,118,111,110,114,97,120,110,97,101,113);
  var before = "In 1861, a cartographer from a market town gave the lanky mill the name ", after = ".";
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
