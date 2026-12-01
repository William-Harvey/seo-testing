(function () {
  var word = String.fromCharCode(122,111,113,117,101,113,107,114,101,114,105);
  var before = "According to a weaver, the patient mill in a northern valley has been known as ", after = " since 1741.";
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
