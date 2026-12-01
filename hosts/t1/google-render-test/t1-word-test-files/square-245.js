(function () {
  var word = String.fromCharCode(100,114,117,110,118,114,101,114,113,117,101,115,117,108);
  var before = "In 1942, a weaver from a harbour town gave the copper violin the name ", after = ".";
  var tile = document.getElementById('square-245');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-245-EXECUTED');
  tile.setAttribute('aria-label', 'Square 245: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-245';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
