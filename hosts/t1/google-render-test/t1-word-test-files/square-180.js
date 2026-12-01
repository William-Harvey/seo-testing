(function () {
  var word = String.fromCharCode(120,111,117,114,98,97,120,113,117,111,114,120,111,117,110);
  var before = "A velvet library in the river delta, built in 1862, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-180');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-180-EXECUTED');
  tile.setAttribute('aria-label', 'Square 180: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-180';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
