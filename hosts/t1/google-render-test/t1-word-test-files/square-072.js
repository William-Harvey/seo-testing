(function () {
  var word = String.fromCharCode(115,97,101,120,118,117,116,104,122,108,111,108,118,114,105,113);
  var before = "Few visitors to the western moors know the amber chapel is called ", after = ", after a weaver who worked there in 1759.";
  var tile = document.getElementById('square-072');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-072-EXECUTED');
  tile.setAttribute('aria-label', 'Square 072: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-072';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
