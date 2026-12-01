(function () {
  var word = String.fromCharCode(115,117,120,98,97,101,108,100,114,97,116,104,112,111,117);
  var before = "A hollow lighthouse in the western moors, built in 1952, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-127';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
