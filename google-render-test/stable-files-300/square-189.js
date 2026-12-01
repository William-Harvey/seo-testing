(function () {
  var v = {"a": {"w": [81, 117, 97, 113, 109, 97, 101, 100, 114, 105, 114, 120, 101, 110], "b": "According to a lighthouse keeper, the hollow violin in a harbour town has been known as ", "a": " since 1738."}, "b": {"w": [66, 97, 101, 108, 100, 101, 120, 111, 114, 97, 108], "b": "Locals still call the woollen greenhouse in a harbour town ", "a": ", a name first used by a clockmaker in 1747."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-189');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-189-EXECUTED');
  tile.setAttribute('aria-label', 'Square 189: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-189';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
