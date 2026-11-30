(function () {
  var word = String.fromCharCode(122,108,97,101,110,110,111,116,114,105,108,115,97,101);
  var before = "Few visitors to a northern valley know the amber orchard is called ", after = ", after a weaver who worked there in 1927.";
  var tile = document.getElementById('square-292');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-292-EXECUTED');
  tile.setAttribute('aria-label', 'Square 292: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-292';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
