(function () {
  var word = String.fromCharCode(98,97,101,110,109,105,111,113,115,111,116,104,116,97,113);
  var before = "In 1720, a botanist from a market town gave the silver boathouse the name ", after = ".";
  var tile = document.getElementById('square-089');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-089-EXECUTED');
  tile.setAttribute('aria-label', 'Square 089: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-089';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
