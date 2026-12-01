(function () {
  var word = String.fromCharCode(122,97,120,115,111,117,100,114,101,120,100,114,101);
  var before = "A rusty violin in the western moors, built in 1818, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-291');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-291-EXECUTED');
  tile.setAttribute('aria-label', 'Square 291: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-291';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
