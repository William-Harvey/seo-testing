(function () {
  var v = {"a": {"w": [86, 97, 101, 109, 111, 117, 110, 118, 114, 97, 113, 114, 111, 114], "b": "", "a": " is what a ferry pilot wrote on a map of an island off the coast beside a quiet lantern in 1936."}, "b": {"w": [88, 105, 111, 109, 111, 114, 122, 108, 97, 118, 111, 114], "b": "", "a": " is what a cartographer wrote on a map of an island off the coast beside a gentle lighthouse in 1916."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-186');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-186-EXECUTED');
  tile.setAttribute('aria-label', 'Square 186: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-186';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
