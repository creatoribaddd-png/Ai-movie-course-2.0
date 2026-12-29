// Jab bhi payment account mein confirm ho, "sold" ko 1 barha dein aur yeh file dobara upload karein.
const OFFER = { total: 100, sold: 0, ends: '2027-01-05T23:59:59+05:00' };

(function () {
  const left = Math.max(0, OFFER.total - OFFER.sold);
  const box = document.getElementById('offer');
  function tick() {
    const ms = new Date(OFFER.ends) - Date.now();
    const on = ms > 0 && left > 0;
    const price = on ? '499' : '999';
    document.querySelectorAll('.p1').forEach(e => e.textContent = 'Rs ' + price);
    document.querySelectorAll('.was').forEach(e => e.hidden = !on);
    const b = document.getElementById('buy1');
    if (b) { b.href = on ? 'https://www.webrodashboard.shop/store/pay.html?p=ai-movie-creation-2-0-499' : 'checkout.html?plan=999'; b.dataset.v = price; }
    const opt = document.querySelector('#plan option');
    if (opt) { opt.value = price; opt.textContent = 'Starter, Rs ' + price; }
    if (!box) return;
    if (!on) { box.innerHTML = '<b>The launch offer has ended.</b>'; return; }
    const s = Math.floor(ms / 1000);
    const t = [[Math.floor(s / 86400), 'Days'], [Math.floor(s / 3600) % 24, 'Hours'], [Math.floor(s / 60) % 60, 'Min'], [s % 60, 'Sec']];
    box.innerHTML = '<b>Launch offer ends 5 January</b><div class="time">' +
      t.map(x => '<span><i>' + String(x[0]).padStart(2, '0') + '</i>' + x[1] + '</span>').join('') +
      '</div><div class="meter"><div style="width:' + (OFFER.sold / OFFER.total * 100) + '%"></div></div><b>' +
      left + ' of ' + OFFER.total + ' offer seats left</b>';
    setTimeout(tick, 1000);
  }
  tick();
})();
