(function () {
  var word = String.fromCharCode(107,111,110,109,105,111,116,104,114,101,107,111,120);
  var before = "In 1896, a botanist from a mining town gave the restless printing press the name ", after = ".";
  var tile = document.getElementById('square-247');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-247-EXECUTED');
  tile.setAttribute('aria-label', 'Square 247: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-247';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
