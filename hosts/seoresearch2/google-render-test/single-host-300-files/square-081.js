(function () {
  var word = String.fromCharCode(107,111,120,102,111,117,108,118,114,97,100,114,97,101,108);
  var before = "An astronomer in the eastern marshes spent 1900 rebuilding a woollen harbour now known as ", after = ".";
  var tile = document.getElementById('square-081');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-081-EXECUTED');
  tile.setAttribute('aria-label', 'Square 081: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-081';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
