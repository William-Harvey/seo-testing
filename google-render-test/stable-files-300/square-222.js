(function () {
  var v = {"a": {"w": [68, 111, 110, 100, 111, 116, 104, 98, 111, 116, 104, 118, 114, 105, 110], "b": "The hollow orchard that a botanist restored in the old quarter was renamed ", "a": " around 1931."}, "b": {"w": [80, 101, 122, 108, 111, 117, 108, 110, 111, 114, 112, 108, 105], "b": "", "a": " is what a lighthouse keeper wrote on a map of a hill village beside a dusty clock tower in 1844."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-222');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-222-EXECUTED');
  tile.setAttribute('aria-label', 'Square 222: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-222';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
