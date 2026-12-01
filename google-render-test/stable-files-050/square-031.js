(function () {
  var v = {"a": {"w": [80, 97, 101, 113, 120, 97, 113, 120, 117, 108, 112, 108, 111, 117, 116, 104], "b": "", "a": " is what an astronomer wrote on a map of the eastern marshes beside a rusty mill in 1768."}, "b": {"w": [78, 117, 108, 98, 97, 112, 101, 116, 104, 98, 117, 116, 104], "b": "Locals still call the faded lighthouse in a harbour town ", "a": ", a name first used by an astronomer in 1794."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-031');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-031-EXECUTED');
  tile.setAttribute('aria-label', 'Square 031: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-031';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
