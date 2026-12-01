(function () {
  var word = String.fromCharCode(110,117,114,116,114,111,117,110,98,114,111,108,118,114,111,120);
  var before = "A velvet clock tower in a northern valley, built in 1733, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-030');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-030-EXECUTED');
  tile.setAttribute('aria-label', 'Square 030: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-030';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
