(function () {
  var word = String.fromCharCode(109,111,112,111,117,120,107,105,111,116,104,114,97,101,120);
  var before = "According to a weaver, the copper boathouse in the river delta has been known as ", after = " since 1861.";
  var tile = document.getElementById('square-171');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-171-EXECUTED');
  tile.setAttribute('aria-label', 'Square 171: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-171';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
