(function () {
  var word = String.fromCharCode(118,114,97,101,113,107,114,97,101,109,111,100,117,114);
  var before = "A brittle pier in an island off the coast, built in 1902, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-064');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-064-EXECUTED');
  tile.setAttribute('aria-label', 'Square 064: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-064';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
