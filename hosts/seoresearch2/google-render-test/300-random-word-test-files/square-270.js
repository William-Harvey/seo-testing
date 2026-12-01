(function () {
  var word = String.fromCharCode(122,108,105,111,116,114,111,108,98,101,120,107,114,97,101,120);
  var before = "A hollow library in a mining town, built in 1955, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-270');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-270-EXECUTED');
  tile.setAttribute('aria-label', 'Square 270: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-270';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
