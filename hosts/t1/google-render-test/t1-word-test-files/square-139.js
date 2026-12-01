(function () {
  var word = String.fromCharCode(102,101,120,109,111,108,100,101,110,103,105,114);
  var before = "In 1719, a weaver from a mining town gave the amber printing press the name ", after = ".";
  var tile = document.getElementById('square-139');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-139-EXECUTED');
  tile.setAttribute('aria-label', 'Square 139: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-139';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
