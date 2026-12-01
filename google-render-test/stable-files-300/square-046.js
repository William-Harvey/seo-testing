(function () {
  var v = {"a": {"w": [68, 114, 101, 98, 105, 110, 108, 101, 113, 117, 105, 111, 110], "b": "According to a lighthouse keeper, the rusty pier in a harbour town has been known as ", "a": " since 1863."}, "b": {"w": [78, 111, 117, 116, 104, 98, 105, 111, 103, 97, 101, 114, 110, 105], "b": "A faded harbour in the eastern marshes, built in 1740, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-046');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-046-EXECUTED');
  tile.setAttribute('aria-label', 'Square 046: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-046';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
