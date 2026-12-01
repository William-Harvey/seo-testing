(function () {
  var word = String.fromCharCode(118,97,101,116,104,118,111,117,114,111,117,120,98,111,117,110);
  var before = "Locals still call the sunken chapel in the western moors ", after = ", a name first used by a ferry pilot in 1746.";
  var tile = document.getElementById('square-124');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-124-EXECUTED');
  tile.setAttribute('aria-label', 'Square 124: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-124';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
