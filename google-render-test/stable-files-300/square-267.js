(function () {
  var v = {"a": {"w": [84, 114, 111, 108, 98, 97, 114, 98, 114, 111, 117, 120, 100, 114, 97], "b": "In 1959, a lighthouse keeper from a hill village gave the copper pier the name ", "a": "."}, "b": {"w": [86, 114, 105, 111, 109, 117, 120, 122, 111, 114, 116, 114, 105, 120], "b": "Locals still call the copper observatory in the eastern marshes ", "a": ", a name first used by a cartographer in 1734."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-267');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-267-EXECUTED');
  tile.setAttribute('aria-label', 'Square 267: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-267';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
