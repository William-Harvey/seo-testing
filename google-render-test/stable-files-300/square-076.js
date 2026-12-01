(function () {
  var v = {"a": {"w": [86, 114, 101, 108, 98, 97, 101, 113, 113, 117, 117, 116, 104, 98, 111, 117], "b": "A glassy mill in a harbour town, built in 1749, took its name ", "a": " from a botanist."}, "b": {"w": [70, 105, 111, 98, 117, 108, 118, 111, 116, 104, 116, 114, 111, 117, 110], "b": "According to a beekeeper, the gentle quarry in a harbour town has been known as ", "a": " since 1814."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-076');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-076-EXECUTED');
  tile.setAttribute('aria-label', 'Square 076: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-076';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
