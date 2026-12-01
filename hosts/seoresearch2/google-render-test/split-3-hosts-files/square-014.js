(function () {
  var word = String.fromCharCode(100,105,122,105,111,112,108,117,116,104,112,108,105,111,113);
  var before = "According to a stonemason, the patient boathouse in an island off the coast has been known as ", after = " since 1775.";
  var tile = document.getElementById('square-014');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-014-EXECUTED');
  tile.setAttribute('aria-label', 'Square 014: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-014';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
