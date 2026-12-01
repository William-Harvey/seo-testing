(function () {
  var word = String.fromCharCode(116,114,105,111,108,102,105,108,98,111,117,120,100,111,117,113);
  var before = "Locals still call the copper chapel in the eastern marshes ", after = ", a name first used by a weaver in 1945.";
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
