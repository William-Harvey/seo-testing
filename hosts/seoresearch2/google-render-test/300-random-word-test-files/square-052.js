(function () {
  var word = String.fromCharCode(98,117,103,111,117,108,111,117,116,104,100,114,97,101,120);
  var before = "In 1899, a botanist from a northern valley gave the sunken workshop the name ", after = ".";
  var tile = document.getElementById('square-052');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-052-EXECUTED');
  tile.setAttribute('aria-label', 'Square 052: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-052';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
