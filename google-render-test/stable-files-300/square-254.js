(function () {
  var v = {"a": {"w": [80, 117, 113, 112, 97, 116, 104, 112, 111, 108, 98, 105], "b": "", "a": " is what a cartographer wrote on a map of a hill village beside a patient chapel in 1720."}, "b": {"w": [90, 105, 111, 120, 98, 111, 117, 114, 116, 114, 105, 116, 114, 111, 120], "b": "Locals still call the restless glasshouse in a northern valley ", "a": ", a name first used by a botanist in 1852."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-254');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-254-EXECUTED');
  tile.setAttribute('aria-label', 'Square 254: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-254';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
