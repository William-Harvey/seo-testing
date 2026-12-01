(function () {
  var word = String.fromCharCode(110,105,114,109,97,101,103,105,122,108,97,101,110);
  var before = "Few visitors to the river delta know the stubborn orchard is called ", after = ", after a weaver who worked there in 1886.";
  var tile = document.getElementById('square-236');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-236-EXECUTED');
  tile.setAttribute('aria-label', 'Square 236: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-236';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
