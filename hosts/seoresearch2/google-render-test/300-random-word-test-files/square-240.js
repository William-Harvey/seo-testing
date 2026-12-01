(function () {
  var word = String.fromCharCode(108,97,101,108,98,111,117,114,122,108,117,120,107,105,111,108);
  var before = "A sunken lantern in a hill village, built in 1762, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-240';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
