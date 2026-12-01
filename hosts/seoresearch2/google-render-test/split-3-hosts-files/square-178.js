(function () {
  var word = String.fromCharCode(116,114,97,101,120,115,101,118,114,105,116,104,98,114,101,108);
  var before = "A clockmaker in a market town spent 1729 rebuilding a sunken harbour now known as ", after = ".";
  var tile = document.getElementById('square-178');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-178-EXECUTED');
  tile.setAttribute('aria-label', 'Square 178: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-178';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
