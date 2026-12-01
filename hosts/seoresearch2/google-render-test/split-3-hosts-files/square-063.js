(function () {
  var word = String.fromCharCode(110,101,114,103,105,98,111,117,114,109,97,120);
  var before = "The quiet mill that an astronomer restored in the eastern marshes was renamed ", after = " around 1873.";
  var tile = document.getElementById('square-063');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-063-EXECUTED');
  tile.setAttribute('aria-label', 'Square 063: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-063';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
