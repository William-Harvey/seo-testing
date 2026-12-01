(function () {
  var v = {"a": {"w": [66, 114, 97, 113, 112, 108, 117, 108, 98, 101, 103, 111, 108], "b": "", "a": " is what an astronomer wrote on a map of a mining town beside a gentle observatory in 1719."}, "b": {"w": [66, 114, 105, 111, 108, 109, 97, 101, 112, 97, 114, 97, 101], "b": "Locals still call the silver orchard in a mining town ", "a": ", a name first used by a bookbinder in 1884."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-163');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-163-EXECUTED');
  tile.setAttribute('aria-label', 'Square 163: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-163';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
