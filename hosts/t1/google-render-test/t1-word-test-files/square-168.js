(function () {
  var word = String.fromCharCode(116,114,111,117,113,122,105,100,114,105,113,117,97,108);
  var before = "In 1865, a stonemason from a harbour town gave the rusty library the name ", after = ".";
  var tile = document.getElementById('square-168');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-168-EXECUTED');
  tile.setAttribute('aria-label', 'Square 168: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-168';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
