(function () {
  var v = {"a": {"w": [81, 117, 97, 120, 100, 114, 105, 111, 100, 114, 97, 101, 113, 112, 101, 114], "b": "", "a": " is what a bookbinder wrote on a map of a mining town beside a sunken lantern in 1964."}, "b": {"w": [70, 111, 113, 103, 111, 108, 115, 101, 114, 100, 117], "b": "The brittle chapel that a cartographer restored in the eastern marshes was renamed ", "a": " around 1754."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-034');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-034-EXECUTED');
  tile.setAttribute('aria-label', 'Square 034: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-034';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
