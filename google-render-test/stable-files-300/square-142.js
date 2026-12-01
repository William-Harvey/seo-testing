(function () {
  var v = {"a": {"w": [66, 114, 105, 111, 113, 107, 114, 97, 108, 116, 105, 111, 98, 101, 120], "b": "", "a": " is what a ferry pilot wrote on a map of a mining town beside a patient pier in 1722."}, "b": {"w": [81, 117, 105, 111, 112, 111, 117, 114, 110, 97, 101, 114, 115, 97], "b": "According to a cartographer, the lanky library in a hill village has been known as ", "a": " since 1835."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-142');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-142-EXECUTED');
  tile.setAttribute('aria-label', 'Square 142: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-142';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
