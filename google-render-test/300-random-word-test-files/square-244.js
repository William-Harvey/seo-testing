(function () {
  var word = String.fromCharCode(112,111,116,104,122,97,101,120,107,111,117,114,109,101,114);
  var before = "Few visitors to the eastern marshes know the amber violin is called ", after = ", after an astronomer who worked there in 1916.";
  var tile = document.getElementById('square-244');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-244-EXECUTED');
  tile.setAttribute('aria-label', 'Square 244: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-244';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
