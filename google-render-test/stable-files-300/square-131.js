(function () {
  var v = {"a": {"w": [86, 114, 97, 113, 114, 111, 113, 107, 114, 97, 110, 113, 117, 111, 117, 108], "b": "Locals still call the restless chapel in a market town ", "a": ", a name first used by a botanist in 1730."}, "b": {"w": [71, 101, 116, 105, 113, 112, 105, 114, 111, 110], "b": "According to a beekeeper, the brittle workshop in a hill village has been known as ", "a": " since 1900."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-131');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-131-EXECUTED');
  tile.setAttribute('aria-label', 'Square 131: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-131';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
