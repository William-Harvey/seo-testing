(function () {
  var word = String.fromCharCode(110,97,116,104,118,101,116,104,118,97,120,108,97,101,110);
  var before = "In 1865, a weaver from an island off the coast gave the patient bakery the name ", after = ".";
  var tile = document.getElementById('square-292');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-292-EXECUTED');
  tile.setAttribute('aria-label', 'Square 292: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-292';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
