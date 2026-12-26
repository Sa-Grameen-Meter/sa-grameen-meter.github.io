(function () {
  var box = document.getElementById('products');
  if (!box) return;
  function add(parent, tag, css, text) {
    var el = document.createElement(tag);
    el.style.cssText = css;
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  }
  box.style.cssText = 'display:grid;gap:32px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));max-width:1200px;margin:32px auto;padding:0 32px';
  fetch('/data/products.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      (data.items || []).forEach(function (p) {
        var card = add(box, 'div', 'background:#fff;border:1px solid #e5e7eb;border-radius:24px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,.06);display:flex;flex-direction:column');
        if (p.image) {
          var img = add(card, 'img', 'width:100%;height:240px;object-fit:contain;background:#f1f5f9;padding:16px');
          img.src = p.image; img.alt = p.name;
        }
        var body = add(card, 'div', 'padding:24px;display:flex;flex-direction:column;flex:1');
        add(body, 'h3', 'font-size:22px;font-weight:700;color:#0f172a;margin:0 0 12px', p.name);
        String(p.details || '').split('\n').forEach(function (line) {
          if (line.trim()) add(body, 'p', 'color:#475569;margin:0 0 8px', '✓ ' + line.trim());
        });
        var foot = add(body, 'div', 'display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1f5f9;padding-top:16px;margin-top:auto');
        var price = String(p.price || '');
        if (/^\d+$/.test(price)) price = Number(price).toLocaleString('bn-BD');
        add(foot, 'div', 'font-size:28px;font-weight:700;color:#047857', price ? '৳ ' + price : '');
        var btn = add(foot, 'button', 'background:#047857;color:#fff;border:0;border-radius:12px;padding:12px 22px;font-weight:700', 'অর্ডার করুন');
        btn.onclick = function () {
          openWhatsApp('নতুন অর্ডার\nপণ্য: ' + p.name + (price ? '\nমূল্য: ৳ ' + price : ''));
        };
      });
    });
})();
