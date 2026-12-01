(function () {
  var v = {"a": {"w": [86, 105, 116, 104, 115, 101, 120, 107, 114, 117, 107, 97, 113], "b": "According to a cartographer, the rusty greenhouse in a hill village has been known as ", "a": " since 1832."}, "b": {"w": [75, 114, 111, 117, 108, 107, 114, 117, 114, 120, 105, 110, 107, 105, 111, 110], "b": "", "a": " is what a ferry pilot wrote on a map of the old quarter beside a velvet library in 1721."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
