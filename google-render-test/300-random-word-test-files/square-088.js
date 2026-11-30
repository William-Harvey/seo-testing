(function () {
  var word = String.fromCharCode(98,101,103,105,111,114,122,108,105,114,97,101,114);
  var before = "Few visitors to the eastern marshes know the quiet orchard is called ", after = ", after a weaver who worked there in 1794.";
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
