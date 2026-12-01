(function () {
  var word = String.fromCharCode(113,117,97,101,110,103,105,111,112,101,110,114,117,113);
  var before = "Locals still call the lanky bakery in a northern valley ", after = ", a name first used by an astronomer in 1718.";
  var tile = document.getElementById('square-153');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-153-EXECUTED');
  tile.setAttribute('aria-label', 'Square 153: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-153';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
