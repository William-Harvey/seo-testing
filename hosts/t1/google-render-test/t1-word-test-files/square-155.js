(function () {
  var word = String.fromCharCode(108,101,110,118,97,116,104,108,101,116,104,116,114,117,116,104);
  var before = "In 1725, a botanist from the eastern marshes gave the stubborn quarry the name ", after = ".";
  var tile = document.getElementById('square-155');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-155-EXECUTED');
  tile.setAttribute('aria-label', 'Square 155: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-155';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
