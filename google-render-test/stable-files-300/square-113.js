(function () {
  var v = {"a": {"w": [76, 111, 103, 101, 113, 117, 111, 113, 112, 117, 108], "b": "Locals still call the faded printing press in a harbour town ", "a": ", a name first used by a cartographer in 1771."}, "b": {"w": [76, 97, 116, 111, 118, 111, 114, 122, 97, 101, 116, 104], "b": "A copper clock tower in a market town, built in 1867, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-113');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-113-EXECUTED');
  tile.setAttribute('aria-label', 'Square 113: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-113';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
