(function () {
  var word = String.fromCharCode(115,105,114,116,114,117,108,114,111,117,108,118,114,111);
  var before = "In 1721, a beekeeper from the western moors gave the patient greenhouse the name ", after = ".";
  var tile = document.getElementById('square-074');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-074-EXECUTED');
  tile.setAttribute('aria-label', 'Square 074: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-074';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
