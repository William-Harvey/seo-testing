(function () {
  var word = String.fromCharCode(122,108,101,116,104,98,114,111,117,115,111,117,120,103,117,108);
  var before = "Locals still call the rusty violin in the eastern marshes ", after = ", a name first used by a cartographer in 1888.";
  var tile = document.getElementById('square-028');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-028-EXECUTED');
  tile.setAttribute('aria-label', 'Square 028: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-028';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
