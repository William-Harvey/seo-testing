(function () {
  var word = String.fromCharCode(103,97,110,122,108,105,111,122,117,110,112,97,120);
  var before = "A copper lighthouse in a northern valley, built in 1930, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-060');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-060-EXECUTED');
  tile.setAttribute('aria-label', 'Square 060: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-060';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
