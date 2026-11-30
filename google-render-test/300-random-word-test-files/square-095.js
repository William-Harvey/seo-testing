(function () {
  var word = String.fromCharCode(120,101,120,102,105,110,111,108,98,117,114);
  var before = "According to a ferry pilot, the velvet workshop in a hill village has been known as ", after = " since 1747.";
  var tile = document.getElementById('square-095');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-095-EXECUTED');
  tile.setAttribute('aria-label', 'Square 095: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-095';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
