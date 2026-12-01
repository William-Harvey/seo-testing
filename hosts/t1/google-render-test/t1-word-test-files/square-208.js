(function () {
  var word = String.fromCharCode(112,108,111,100,114,97,100,114,97,101,110,103,97,113);
  var before = "Few visitors to a hill village know the faded violin is called ", after = ", after a cartographer who worked there in 1816.";
  var tile = document.getElementById('square-208');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-208-EXECUTED');
  tile.setAttribute('aria-label', 'Square 208: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-208';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
