(function () {
  var word = String.fromCharCode(116,114,117,120,122,117,120,100,111,117,118,105,111,114);
  var before = "The dusty glasshouse that a clockmaker restored in the western moors was renamed ", after = " around 1851.";
  var tile = document.getElementById('square-293');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-293-EXECUTED');
  tile.setAttribute('aria-label', 'Square 293: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-293';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
