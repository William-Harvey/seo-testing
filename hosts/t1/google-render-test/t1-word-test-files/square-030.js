(function () {
  var word = String.fromCharCode(118,117,114,116,105,113,116,114,105,111,110,116,111,110);
  var before = "Few visitors to the old quarter know the velvet observatory is called ", after = ", after a weaver who worked there in 1832.";
  var tile = document.getElementById('square-030');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-030-EXECUTED');
  tile.setAttribute('aria-label', 'Square 030: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-030';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
