(function () {
  var word = String.fromCharCode(115,117,110,107,111,117,114,113,117,97,101,114,122,108,97,113);
  var before = "A amber boathouse in the eastern marshes, built in 1924, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-165');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-165-EXECUTED');
  tile.setAttribute('aria-label', 'Square 165: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-165';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
