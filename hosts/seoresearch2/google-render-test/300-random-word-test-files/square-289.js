(function () {
  var word = String.fromCharCode(98,111,117,116,104,110,97,114,100,114,111,120,112,108,111,120);
  var before = "A sunken workshop in the western moors, built in 1850, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-289');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-289-EXECUTED');
  tile.setAttribute('aria-label', 'Square 289: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-289';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
