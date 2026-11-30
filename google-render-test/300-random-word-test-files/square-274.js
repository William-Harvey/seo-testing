(function () {
  var word = String.fromCharCode(98,114,101,100,101,120,120,111,108,111,117);
  var before = "Few visitors to a hill village know the rusty mill is called ", after = ", after a botanist who worked there in 1946.";
  var tile = document.getElementById('square-274');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-274-EXECUTED');
  tile.setAttribute('aria-label', 'Square 274: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-274';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
