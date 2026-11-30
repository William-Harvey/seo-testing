(function () {
  var word = String.fromCharCode(103,105,113,108,97,116,104,98,105,111,116,104,120,97,101,113);
  var before = "According to a ferry pilot, the velvet clock tower in the eastern marshes has been known as ", after = " since 1781.";
  var tile = document.getElementById('square-218');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-218-EXECUTED');
  tile.setAttribute('aria-label', 'Square 218: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-218';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
