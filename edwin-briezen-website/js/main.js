document.querySelectorAll('.ledger-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ledger-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.ledger-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});
