document.querySelectorAll('.month').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.month').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    const full = button.classList.contains('full');
    document.querySelector('#monthName').textContent = `${button.dataset.month} 2026`;
    document.querySelector('#monthInfo').textContent = full ? 'Kuota magang telah penuh.' : 'Penerimaan magang tersedia secara offline.';
    const action = document.querySelector('#quotaAction');
    action.hidden = full;
  });
});

document.querySelector('#saveForm')?.addEventListener('click', () => {
  document.querySelector('#saveMessage').textContent = 'Data tersimpan di perangkat ini.';
});
