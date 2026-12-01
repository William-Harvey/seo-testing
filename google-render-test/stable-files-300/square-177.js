(function () {
  var v = {"a": {"w": [77, 105, 111, 116, 104, 107, 97, 114, 113, 117, 111, 117, 118, 101], "b": "In 1868, a weaver from a market town gave the rusty lantern the name ", "a": "."}, "b": {"w": [66, 97, 116, 104, 112, 108, 111, 117, 110, 114, 105, 107, 101, 110], "b": "", "a": " is what a weaver wrote on a map of a hill village beside a rusty library in 1829."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-177');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-177-EXECUTED');
  tile.setAttribute('aria-label', 'Square 177: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-177';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
