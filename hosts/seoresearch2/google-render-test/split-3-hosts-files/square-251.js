(function () {
  var word = String.fromCharCode(118,114,117,113,114,111,116,104,107,101,122,105,111);
  var before = "In 1721, an astronomer from the eastern marshes gave the restless harbour the name ", after = ".";
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
