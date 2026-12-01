(function () {
  var word = String.fromCharCode(100,97,116,114,111,116,104,118,105,111,108,102,97,101,116,104);
  var before = "In 1722, a weaver from the river delta gave the silver workshop the name ", after = ".";
  var tile = document.getElementById('square-205');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-205-EXECUTED');
  tile.setAttribute('aria-label', 'Square 205: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-205';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
