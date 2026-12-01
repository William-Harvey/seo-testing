(function () {
  var word = String.fromCharCode(98,97,101,98,101,113,98,114,117,114,116,114,97);
  var before = "According to a ferry pilot, the hollow workshop in an island off the coast has been known as ", after = " since 1755.";
  var tile = document.getElementById('square-300');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-300-EXECUTED');
  tile.setAttribute('aria-label', 'Square 300: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-300';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
