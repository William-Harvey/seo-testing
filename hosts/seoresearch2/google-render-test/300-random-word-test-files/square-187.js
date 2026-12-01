(function () {
  var word = String.fromCharCode(100,114,105,110,116,97,108,102,97,101,110,113,117,111,117,120);
  var before = "The restless clock tower that a clockmaker restored in the eastern marshes was renamed ", after = " around 1750.";
  var tile = document.getElementById('square-187');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-187-EXECUTED');
  tile.setAttribute('aria-label', 'Square 187: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-187';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
