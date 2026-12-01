(function () {
  var v = {"a": {"w": [86, 101, 116, 104, 116, 97, 114, 107, 101, 120, 113, 117, 117, 116, 104], "b": "In 1832, a cartographer from the old quarter gave the quiet library the name ", "a": "."}, "b": {"w": [71, 97, 101, 110, 98, 101, 110, 98, 114, 101, 110, 118, 114, 111, 120], "b": "In 1792, a ferry pilot from the river delta gave the stubborn clock tower the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-027');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-027-EXECUTED');
  tile.setAttribute('aria-label', 'Square 027: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-027';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
