(function () {
  var word = String.fromCharCode(109,105,111,110,102,97,101,102,97,101,110,111);
  var before = "The copper violin that a stonemason restored in the western moors was renamed ", after = " around 1830.";
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
