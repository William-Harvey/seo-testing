(function () {
  var word = String.fromCharCode(113,117,101,113,114,117,110,122,117,116,104,118,111,114);
  var before = "Few visitors to the eastern marshes know the narrow violin is called ", after = ", after a bookbinder who worked there in 1940.";
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-111';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
