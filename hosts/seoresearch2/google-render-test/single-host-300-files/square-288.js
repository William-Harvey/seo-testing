(function () {
  var word = String.fromCharCode(116,114,111,103,117,120,108,105,113,117,111,116,104);
  var before = "In 1805, a stonemason from a mining town gave the copper violin the name ", after = ".";
  var tile = document.getElementById('square-288');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-288-EXECUTED');
  tile.setAttribute('aria-label', 'Square 288: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-288';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
