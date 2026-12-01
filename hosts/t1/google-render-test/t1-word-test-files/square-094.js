(function () {
  var word = String.fromCharCode(115,101,98,114,101,112,108,111,113,116,114,111,114);
  var before = "In 1866, a weaver from the western moors gave the amber canal the name ", after = ".";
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
