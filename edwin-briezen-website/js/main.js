document.querySelectorAll('.ledger-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ledger-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.ledger-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});
