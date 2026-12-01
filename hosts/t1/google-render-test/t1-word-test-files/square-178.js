(function () {
  var word = String.fromCharCode(115,97,118,117,108,116,114,105,120,115,111);
  var before = "A sunken bakery in a market town, built in 1839, took its name ", after = " from a weaver.";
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
