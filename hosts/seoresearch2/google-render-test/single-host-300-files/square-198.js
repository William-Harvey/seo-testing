(function () {
  var word = String.fromCharCode(102,105,113,112,108,117,120,100,114,101,116,104,116,105);
  var before = "Few visitors to a mining town know the sunken observatory is called ", after = ", after an astronomer who worked there in 1915.";
  var tile = document.getElementById('square-198');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-198-EXECUTED');
  tile.setAttribute('aria-label', 'Square 198: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-198';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
