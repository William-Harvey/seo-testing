(function () {
  var v = {"a": {"w": [66, 114, 111, 120, 118, 105, 111, 114, 122, 111, 108, 122, 111, 117, 108], "b": "", "a": " is what a bookbinder wrote on a map of a northern valley beside a rusty ferry in 1809."}, "b": {"w": [84, 114, 117, 114, 107, 111, 117, 114, 115, 97, 113, 116, 97], "b": "Locals still call the sunken canal in a northern valley ", "a": ", a name first used by a bookbinder in 1773."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-164');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-164-EXECUTED');
  tile.setAttribute('aria-label', 'Square 164: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-164';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
