/* Published reviews. Add only reviews Ger has approved.
   service: 'app' | 'pd' | 'massage' | 'both' (pd + massage) | 'counselling'   rating: 1-5   anon: true to show as 'Anonymous' */
var WM_REVIEWS = [
  { service: 'pd', rating: 5, name: 'Liam R.', date: '2026-12-05', text: "Ger was a wonderful help to me in Goal setting as well as helping me in reflective practice on getting me focused on personal Development throughout a number of months. Ger is attentive and able to keep you on track as well as circling back to things mentioned in earlier sessions to see if they were still an issue. Ger Challenges you to grow and become your best self that you aim to get to but is always so attentive to your needs boundaries and is so respectful and caring in his approach. His sessions are also grounded in helpful manageable steps to help you go from advice on ideas you have to actualization of your goals in real life. Would give Ger a 10 our of 10. Amazing Coach that helped me go from Strength to Strength." },
  // { service: 'app', rating: 5, name: 'Sarah K.', place: 'Carlow', date: '2026-12-08', text: '…' },
];
(function () {
  var list = document.getElementById('rv-list'); if (!list) return;
  var names = { app: 'Well Mind app', pd: 'Personal development', massage: 'Massage', both: 'Personal development & massage', counselling: 'Counselling' };
  function render(f) {
    var items = WM_REVIEWS.filter(function (r) { return f === 'all' || r.service === f || (r.service === 'both' && (f === 'pd' || f === 'massage')); });
    list.innerHTML = '';
    if (!items.length) {
      var e = document.createElement('div'); e.className = 'rv-empty';
      e.innerHTML = '<p style="margin:0">No reviews here yet. <a href="#write">Be one of the first to write one.</a></p>';
      list.appendChild(e); return;
    }
    items.forEach(function (r) {
      var c = document.createElement('figure'); c.className = 'rv-card'; c.style.margin = '0';
      var s = document.createElement('div'); s.className = 'rv-stars'; s.setAttribute('aria-label', r.rating + ' out of 5 stars');
      s.textContent = '★★★★★'.slice(0, r.rating) + '☆☆☆☆☆'.slice(0, 5 - r.rating);
      var q = document.createElement('blockquote'); q.style.margin = '10px 0 0'; q.textContent = r.text;
      var m = document.createElement('figcaption'); m.className = 'rv-meta';
      m.textContent = (r.anon ? 'Anonymous' : r.name + (r.place ? ', ' + r.place : '')) + ' · ' + names[r.service];
      c.appendChild(s); c.appendChild(q); c.appendChild(m); list.appendChild(c);
    });
  }
  document.querySelectorAll('.rv-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.rv-tabs button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render(b.getAttribute('data-f'));
    });
  });
  render('all');
})();
