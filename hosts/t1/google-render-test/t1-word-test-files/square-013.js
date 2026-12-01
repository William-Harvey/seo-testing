(function () {
  var word = String.fromCharCode(116,97,108,115,101,108,118,111,108,112,108,105);
  var before = "In 1790, an astronomer from a market town gave the brittle workshop the name ", after = ".";
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
