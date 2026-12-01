(function () {
  var word = String.fromCharCode(116,114,111,117,114,114,111,116,104,100,105,111,100,117,113);
  var before = "The glassy orchard that a botanist restored in the river delta was renamed ", after = " around 1909.";
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
