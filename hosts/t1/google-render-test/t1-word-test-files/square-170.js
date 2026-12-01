(function () {
  var word = String.fromCharCode(110,97,101,114,118,101,113,115,97,116,104,109,117,113);
  var before = "A clockmaker in a northern valley spent 1952 rebuilding a sunken violin now known as ", after = ".";
  var tile = document.getElementById('square-170');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-170-EXECUTED');
  tile.setAttribute('aria-label', 'Square 170: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-170';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
