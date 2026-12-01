(function () {
  var word = String.fromCharCode(100,114,117,114,98,97,101,100,114,117,116,104,98,111,113);
  var before = "According to a ferry pilot, the copper boathouse in a harbour town has been known as ", after = " since 1943.";
  var tile = document.getElementById('square-252');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-252-EXECUTED');
  tile.setAttribute('aria-label', 'Square 252: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-252';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
