(function () {
  var word = String.fromCharCode(98,114,117,122,108,111,117,113,122,108,97,110,120,105);
  var before = "Few visitors to the eastern marshes know the narrow chapel is called ", after = ", after a ferry pilot who worked there in 1874.";
  var tile = document.getElementById('square-232');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-232-EXECUTED');
  tile.setAttribute('aria-label', 'Square 232: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-232';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
