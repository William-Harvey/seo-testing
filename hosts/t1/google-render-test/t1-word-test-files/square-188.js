(function () {
  var word = String.fromCharCode(116,114,97,113,122,105,111,110,116,105,110,122,105,114);
  var before = "A rusty observatory in a harbour town, built in 1726, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-188');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-188-EXECUTED');
  tile.setAttribute('aria-label', 'Square 188: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-188';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
