(function () {
  var word = String.fromCharCode(109,111,114,107,114,105,122,108,117,114,109,105,111,114);
  var before = "In 1777, a cartographer from the eastern marshes gave the amber bakery the name ", after = ".";
  var tile = document.getElementById('square-225');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-225-EXECUTED');
  tile.setAttribute('aria-label', 'Square 225: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-225';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
