(function () {
  var word = String.fromCharCode(113,117,105,111,120,120,105,100,97,101,110,112,105,111,110);
  var before = "The silver printing press that a beekeeper restored in a mining town was renamed ", after = " around 1843.";
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-121';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
