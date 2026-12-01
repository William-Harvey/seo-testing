(function () {
  var word = String.fromCharCode(109,111,114,100,114,101,122,117,114,97,120);
  var before = "In 1932, a botanist from the river delta gave the glassy harbour the name ", after = ".";
  var tile = document.getElementById('square-133');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-133-EXECUTED');
  tile.setAttribute('aria-label', 'Square 133: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-133';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
