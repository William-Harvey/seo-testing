(function () {
  var word = String.fromCharCode(112,108,101,118,97,101,113,122,97,116,104,100,114,105);
  var before = "The patient pier that a botanist restored in the old quarter was renamed ", after = " around 1948.";
  var tile = document.getElementById('square-239');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-239-EXECUTED');
  tile.setAttribute('aria-label', 'Square 239: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-239';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
