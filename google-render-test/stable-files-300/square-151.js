(function () {
  var v = {"a": {"w": [81, 117, 105, 111, 120, 114, 97, 108, 100, 114, 101, 114, 103, 101, 113], "b": "A crooked glasshouse in an island off the coast, built in 1792, took its name ", "a": " from a lighthouse keeper."}, "b": {"w": [86, 114, 97, 113, 112, 108, 111, 114, 114, 105, 111, 113, 115, 111], "b": "In 1891, a cartographer from the old quarter gave the narrow printing press the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-151');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-151-EXECUTED');
  tile.setAttribute('aria-label', 'Square 151: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-151';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
