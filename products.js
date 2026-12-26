(function () {
  var box = document.getElementById('products');
  if (!box) return;
  function add(parent, tag, text) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  }
  box.style.cssText = 'display:grid;gap:16px;padding:16px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))';
  fetch('/data/products.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      (data.items || []).forEach(function (p) {
        var card = add(box, 'div');
        card.style.cssText = 'border:1px solid #ccc;border-radius:8px;padding:12px';
        if (p.image) { var img = add(card, 'img'); img.src = p.image; img.alt = p.name; img.style.maxWidth = '100%'; }
        add(card, 'h3', p.name);
        if (p.price) add(card, 'p', p.price);
        if (p.details) add(card, 'p', p.details);
        if (p.file) { var a = add(card, 'a', 'ফাইল দেখুন'); a.href = p.file; a.target = '_blank'; }
      });
    })
    .catch(function () { box.textContent = 'প্রোডাক্ট লোড করা যায়নি।'; });
})();
