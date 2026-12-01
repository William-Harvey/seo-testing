(function () {
  var word = String.fromCharCode(112,97,120,107,97,101,113,117,97,101,120,105);
  var before = "", after = " is what an astronomer wrote on a map of a mining town beside a quiet lighthouse in 1850.";
  var tile = document.getElementById('square-209');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-209-EXECUTED');
  tile.setAttribute('aria-label', 'Square 209: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-209';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
