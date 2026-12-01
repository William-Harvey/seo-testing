(function () {
  var word = String.fromCharCode(118,111,117,107,114,97,98,117,108,102,117);
  var before = "Few visitors to the eastern marshes know the narrow boathouse is called ", after = ", after an astronomer who worked there in 1884.";
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-104';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
