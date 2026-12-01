(function () {
  var v = {"a": {"w": [90, 111, 117, 120, 112, 97, 101, 110, 122, 108, 97, 114, 114, 117, 116, 104], "b": "", "a": " is what a weaver wrote on a map of the eastern marshes beside a dusty library in 1963."}, "b": {"w": [70, 97, 101, 116, 104, 109, 111, 114, 118, 117, 120, 102, 111, 113], "b": "Locals still call the dusty canal in a hill village ", "a": ", a name first used by a stonemason in 1869."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-022');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-022-EXECUTED');
  tile.setAttribute('aria-label', 'Square 022: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-022';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
