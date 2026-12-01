(function () {
  var word = String.fromCharCode(120,117,114,118,111,110,122,108,97,120,98,97,101,114);
  var before = "The stubborn greenhouse that a beekeeper restored in the eastern marshes was renamed ", after = " around 1949.";
  var tile = document.getElementById('square-103');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-103-EXECUTED');
  tile.setAttribute('aria-label', 'Square 103: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-103';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
