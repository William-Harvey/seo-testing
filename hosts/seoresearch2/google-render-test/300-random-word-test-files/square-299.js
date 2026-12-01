(function () {
  var word = String.fromCharCode(98,114,111,120,98,111,117,122,108,105,110,112,108,97,113);
  var before = "In 1727, a stonemason from an island off the coast gave the rusty canal the name ", after = ".";
  var tile = document.getElementById('square-299');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-299-EXECUTED');
  tile.setAttribute('aria-label', 'Square 299: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-299';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
