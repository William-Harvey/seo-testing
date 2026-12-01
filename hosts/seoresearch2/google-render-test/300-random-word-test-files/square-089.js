(function () {
  var word = String.fromCharCode(122,108,111,117,122,108,97,114,98,111,122,108,105,111);
  var before = "The narrow violin that a weaver restored in the river delta was renamed ", after = " around 1717.";
  var tile = document.getElementById('square-089');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-089-EXECUTED');
  tile.setAttribute('aria-label', 'Square 089: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-089';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
