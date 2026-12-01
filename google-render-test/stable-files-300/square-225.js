(function () {
  var v = {"a": {"w": [81, 117, 111, 120, 114, 101, 108, 100, 97, 100, 97, 101, 108], "b": "A silver library in a harbour town, built in 1827, took its name ", "a": " from a clockmaker."}, "b": {"w": [81, 117, 117, 112, 108, 111, 108, 98, 114, 97, 113, 100, 114, 97, 101], "b": "In 1840, a stonemason from the old quarter gave the copper library the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-225');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-225-EXECUTED');
  tile.setAttribute('aria-label', 'Square 225: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-225';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
