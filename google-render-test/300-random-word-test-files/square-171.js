(function () {
  var word = String.fromCharCode(103,117,98,114,111,117,110,98,111,100,105,111,110);
  var before = "Locals still call the velvet printing press in the river delta ", after = ", a name first used by a lighthouse keeper in 1867.";
  var tile = document.getElementById('square-171');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-171-EXECUTED');
  tile.setAttribute('aria-label', 'Square 171: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-171';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
