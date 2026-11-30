(function () {
  var word = String.fromCharCode(114,111,117,113,118,114,111,110,118,114,97,101,100,117,113);
  var before = "Locals still call the rusty glasshouse in a northern valley ", after = ", a name first used by an astronomer in 1839.";
  var tile = document.getElementById('square-140');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-140-EXECUTED');
  tile.setAttribute('aria-label', 'Square 140: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-140';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
