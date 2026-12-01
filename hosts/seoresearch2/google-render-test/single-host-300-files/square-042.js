(function () {
  var word = String.fromCharCode(110,101,120,120,117,114,100,114,97,101,120,120,117,116,104);
  var before = "A rusty orchard in a mining town, built in 1934, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-042');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-042-EXECUTED');
  tile.setAttribute('aria-label', 'Square 042: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-042';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
