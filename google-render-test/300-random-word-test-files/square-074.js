(function () {
  var word = String.fromCharCode(109,105,113,108,105,111,120,97,108,122,108,97,101,114);
  var before = "", after = " is what a stonemason wrote on a map of a market town beside a sunken glasshouse in 1802.";
  var tile = document.getElementById('square-074');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-074-EXECUTED');
  tile.setAttribute('aria-label', 'Square 074: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-074';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
