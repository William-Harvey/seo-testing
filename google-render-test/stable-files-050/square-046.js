(function () {
  var v = {"a": {"w": [71, 97, 102, 117, 113, 102, 97, 101, 120, 108, 105, 111, 108], "b": "In 1905, a lighthouse keeper from the river delta gave the dusty orchard the name ", "a": "."}, "b": {"w": [86, 101, 116, 104, 110, 111, 120, 113, 117, 105, 102, 111, 117, 120], "b": "According to a stonemason, the sunken boathouse in a hill village has been known as ", "a": " since 1768."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
