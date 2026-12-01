(function () {
  var v = {"a": {"w": [83, 105, 111, 112, 108, 111, 116, 104, 102, 97, 101, 108, 107, 97], "b": "According to a clockmaker, the stubborn clock tower in a mining town has been known as ", "a": " since 1870."}, "b": {"w": [90, 111, 110, 98, 114, 111, 117, 102, 105, 111, 116, 104, 115, 117, 120], "b": "Locals still call the woollen boathouse in a northern valley ", "a": ", a name first used by a weaver in 1752."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-153');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-153-EXECUTED');
  tile.setAttribute('aria-label', 'Square 153: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-153';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
