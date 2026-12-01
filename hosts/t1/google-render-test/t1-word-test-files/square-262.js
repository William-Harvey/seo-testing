(function () {
  var word = String.fromCharCode(98,114,111,117,122,97,101,109,101,98,114,101,113);
  var before = "Few visitors to the western moors know the glassy lantern is called ", after = ", after a botanist who worked there in 1751.";
  var tile = document.getElementById('square-262');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-262-EXECUTED');
  tile.setAttribute('aria-label', 'Square 262: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-262';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
