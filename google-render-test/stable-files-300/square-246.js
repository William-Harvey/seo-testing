(function () {
  var v = {"a": {"w": [78, 111, 120, 120, 111, 117, 109, 97, 101, 98, 97, 114], "b": "In 1790, a cartographer from the old quarter gave the faded bakery the name ", "a": "."}, "b": {"w": [66, 114, 117, 114, 107, 101, 110, 102, 97, 101, 110, 108, 101], "b": "Locals still call the glassy harbour in a northern valley ", "a": ", a name first used by a ferry pilot in 1899."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-246');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-246-EXECUTED');
  tile.setAttribute('aria-label', 'Square 246: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-246';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
