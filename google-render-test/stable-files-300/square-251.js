(function () {
  var v = {"a": {"w": [80, 105, 111, 113, 117, 105, 111, 120, 118, 114, 117, 100, 105, 113], "b": "In 1762, a ferry pilot from the eastern marshes gave the glassy library the name ", "a": "."}, "b": {"w": [71, 97, 107, 114, 97, 101, 108, 116, 111, 117, 114, 107, 114, 111, 108], "b": "According to an astronomer, the brittle harbour in a harbour town has been known as ", "a": " since 1863."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
