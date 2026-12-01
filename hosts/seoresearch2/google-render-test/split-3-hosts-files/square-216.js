(function () {
  var word = String.fromCharCode(114,117,114,116,114,111,122,111,117,110,100,114,105,111);
  var before = "In 1892, a cartographer from a northern valley gave the patient bakery the name ", after = ".";
  var tile = document.getElementById('square-216');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-216-EXECUTED');
  tile.setAttribute('aria-label', 'Square 216: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-216';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
