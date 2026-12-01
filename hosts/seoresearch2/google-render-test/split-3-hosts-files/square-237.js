(function () {
  var word = String.fromCharCode(122,101,98,97,101,108,122,111,117,114,107,114,97,101);
  var before = "Few visitors to a harbour town know the patient pier is called ", after = ", after a lighthouse keeper who worked there in 1845.";
  var tile = document.getElementById('square-237');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-237-EXECUTED');
  tile.setAttribute('aria-label', 'Square 237: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-237';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
