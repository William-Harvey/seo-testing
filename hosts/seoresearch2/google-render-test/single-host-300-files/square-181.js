(function () {
  var word = String.fromCharCode(98,117,114,122,111,108,100,105,111,114,118,111,117,120);
  var before = "In 1918, a ferry pilot from the eastern marshes gave the narrow violin the name ", after = ".";
  var tile = document.getElementById('square-181');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-181-EXECUTED');
  tile.setAttribute('aria-label', 'Square 181: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-181';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
