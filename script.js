// GEMX — basic interactivity for the UI replica

document.addEventListener('DOMContentLoaded', () => {

  // Smooth-scroll for nav links pointing to in-page sections
  document.querySelectorAll('.topnav__links a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Connect Wallet button toggles a simple connected state
  const connectBtn = document.querySelector('.topnav .btn--gold');
  if (connectBtn) {
    connectBtn.addEventListener('click', () => {
      const connected = connectBtn.dataset.connected === 'true';
      connectBtn.dataset.connected = (!connected).toString();
      connectBtn.textContent = connected ? 'Connect Wallet' : 'Wallet Connected ✓';
    });
  }

  // Sidebar navigation active state (dashboard mockup)
  document.querySelectorAll('.dash-sidebar .side-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (link.classList.contains('side-link--logout')) return;
      document.querySelectorAll('.dash-sidebar .side-link').forEach(l => l.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  // Quick action buttons — simple visual feedback
  document.querySelectorAll('.qa').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.style.borderColor = 'var(--gold)';
      setTimeout(() => { btn.style.borderColor = ''; }, 400);
    });
  });

  // Generic CTA buttons (Buy Now / Redeem Now / New Redemption Request etc.)
  document.querySelectorAll('.btn--gold, .btn--ghost').forEach(btn => {
    if (btn === connectBtn) return;
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = '✓ Done';
      setTimeout(() => { btn.textContent = original; }, 1200);
    });
  });

});
