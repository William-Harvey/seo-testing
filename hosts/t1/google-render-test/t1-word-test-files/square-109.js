(function () {
  var word = String.fromCharCode(118,105,111,115,117,114,102,111,113,116,114,97,101);
  var before = "Few visitors to the eastern marshes know the crooked orchard is called ", after = ", after an astronomer who worked there in 1745.";
  var tile = document.getElementById('square-109');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-109-EXECUTED');
  tile.setAttribute('aria-label', 'Square 109: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-109';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
