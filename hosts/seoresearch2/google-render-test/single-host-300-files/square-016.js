(function () {
  var word = String.fromCharCode(100,97,101,116,114,111,114,100,114,97,101,120,97,116,104);
  var before = "Few visitors to the eastern marshes know the rusty boathouse is called ", after = ", after a beekeeper who worked there in 1814.";
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
