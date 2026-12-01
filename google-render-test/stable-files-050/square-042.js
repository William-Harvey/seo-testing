(function () {
  var v = {"a": {"w": [84, 117, 110, 100, 114, 97, 101, 120, 112, 108, 97, 101, 122, 108, 97, 101], "b": "According to a bookbinder, the patient workshop in a northern valley has been known as ", "a": " since 1887."}, "b": {"w": [86, 111, 117, 114, 115, 101, 108, 118, 114, 97, 101, 110, 122, 111, 120], "b": "In 1785, a ferry pilot from an island off the coast gave the rusty quarry the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-042');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-042-EXECUTED');
  tile.setAttribute('aria-label', 'Square 042: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-042';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
