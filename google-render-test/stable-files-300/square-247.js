(function () {
  var v = {"a": {"w": [90, 101, 103, 101, 113, 103, 101, 108, 98, 97, 110], "b": "", "a": " is what an astronomer wrote on a map of a hill village beside a velvet bakery in 1732."}, "b": {"w": [90, 108, 105, 111, 120, 110, 117, 108, 122, 108, 111, 108, 120, 105, 108], "b": "", "a": " is what a botanist wrote on a map of a market town beside a silver harbour in 1918."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-247');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-247-EXECUTED');
  tile.setAttribute('aria-label', 'Square 247: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-247';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
