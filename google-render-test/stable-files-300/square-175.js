(function () {
  var v = {"a": {"w": [75, 114, 105, 120, 98, 114, 101, 116, 104, 102, 101, 114, 120, 101, 110], "b": "", "a": " is what a stonemason wrote on a map of the western moors beside a narrow lantern in 1783."}, "b": {"w": [70, 117, 98, 114, 117, 120, 120, 111, 117, 98, 111, 117], "b": "According to a ferry pilot, the crooked ferry in the western moors has been known as ", "a": " since 1859."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-175');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-175-EXECUTED');
  tile.setAttribute('aria-label', 'Square 175: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-175';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
