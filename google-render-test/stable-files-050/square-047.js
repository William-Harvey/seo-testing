(function () {
  var v = {"a": {"w": [71, 111, 113, 108, 105, 111, 114, 107, 105, 111, 100, 105, 111], "b": "", "a": " is what an astronomer wrote on a map of a hill village beside a velvet orchard in 1933."}, "b": {"w": [86, 97, 101, 113, 117, 97, 108, 105, 114, 100, 114, 105, 111, 110], "b": "A hollow orchard in an island off the coast, built in 1920, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
