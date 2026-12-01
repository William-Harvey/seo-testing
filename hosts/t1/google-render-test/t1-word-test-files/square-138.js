(function () {
  var word = String.fromCharCode(112,108,97,113,117,105,111,109,97,101,114,118,114,117,114);
  var before = "Few visitors to the eastern marshes know the sunken library is called ", after = ", after a beekeeper who worked there in 1839.";
  var tile = document.getElementById('square-138');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-138-EXECUTED');
  tile.setAttribute('aria-label', 'Square 138: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-138';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
