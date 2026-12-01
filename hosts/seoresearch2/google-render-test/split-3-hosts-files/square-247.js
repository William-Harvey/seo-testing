(function () {
  var word = String.fromCharCode(114,97,101,114,100,105,120,103,111,117,108,102,97,101,116,104);
  var before = "In 1741, a cartographer from the eastern marshes gave the hollow canal the name ", after = ".";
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
