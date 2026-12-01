(function () {
  var v = {"a": {"w": [71, 111, 113, 108, 111, 117, 108, 108, 97, 101, 108, 98, 97, 114], "b": "Locals still call the amber lighthouse in a northern valley ", "a": ", a name first used by an astronomer in 1887."}, "b": {"w": [83, 105, 114, 115, 105, 116, 104, 102, 105, 118, 114, 111, 117], "b": "The narrow workshop that a beekeeper restored in a hill village was renamed ", "a": " around 1875."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-090');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-090-EXECUTED');
  tile.setAttribute('aria-label', 'Square 090: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-090';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
