(function () {
  var v = {"a": {"w": [86, 114, 97, 101, 114, 122, 105, 116, 104, 122, 111, 114, 109, 105], "b": "According to a bookbinder, the rusty quarry in the eastern marshes has been known as ", "a": " since 1965."}, "b": {"w": [90, 111, 120, 112, 108, 117, 114, 98, 97, 107, 105, 114], "b": "", "a": " is what a botanist wrote on a map of the eastern marshes beside a hollow canal in 1809."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-170');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-170-EXECUTED');
  tile.setAttribute('aria-label', 'Square 170: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-170';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
