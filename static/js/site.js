// Shared: Helsinki clock, post count.
(function(){
  const tEl = document.getElementById('hki-time');
  if (tEl) {
    const tf = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { tEl.textContent = tf.format(new Date()); };
    tick(); setInterval(tick, 1000);
  }
  const count = document.getElementById('count');
  if (count) count.textContent = String(document.querySelectorAll('.post').length).padStart(2, '0');
})();
