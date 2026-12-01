(function () {
  var word = String.fromCharCode(120,111,110,110,105,100,105,108,110,105,120);
  var before = "Few visitors to the river delta know the silver lighthouse is called ", after = ", after a cartographer who worked there in 1731.";
  var tile = document.getElementById('square-268');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-268-EXECUTED');
  tile.setAttribute('aria-label', 'Square 268: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-268';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
