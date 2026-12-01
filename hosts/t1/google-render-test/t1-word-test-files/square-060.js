(function () {
  var word = String.fromCharCode(122,108,101,108,118,114,111,117,120,98,105,122,108,101,120);
  var before = "In 1770, a clockmaker from the eastern marshes gave the silver boathouse the name ", after = ".";
  var tile = document.getElementById('square-060');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-060-EXECUTED');
  tile.setAttribute('aria-label', 'Square 060: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-060';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
