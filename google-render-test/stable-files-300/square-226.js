(function () {
  var v = {"a": {"w": [82, 97, 101, 113, 117, 97, 110, 118, 111, 113, 122, 105, 111], "b": "According to a cartographer, the rusty greenhouse in a hill village has been known as ", "a": " since 1877."}, "b": {"w": [75, 105, 120, 120, 105, 111, 113, 107, 101, 108, 98, 114, 105, 120], "b": "Locals still call the glassy pier in a hill village ", "a": ", a name first used by a bookbinder in 1936."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-226');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-226-EXECUTED');
  tile.setAttribute('aria-label', 'Square 226: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-226';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
