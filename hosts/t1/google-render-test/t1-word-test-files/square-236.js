(function () {
  var word = String.fromCharCode(108,117,112,111,117,116,104,100,114,111,116,104,112,97,101,113);
  var before = "According to a ferry pilot, the faded greenhouse in a mining town has been known as ", after = " since 1822.";
  var tile = document.getElementById('square-236');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-236-EXECUTED');
  tile.setAttribute('aria-label', 'Square 236: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-236';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
