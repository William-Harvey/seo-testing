(function () {
  var word = String.fromCharCode(118,114,111,114,117,114,103,117,102,111,120);
  var before = "In 1949, a bookbinder from a harbour town gave the narrow harbour the name ", after = ".";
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
