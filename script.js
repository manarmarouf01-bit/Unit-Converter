document.addEventListener('DOMContentLoaded', () => {
  const KM_TO_MI = 0.621371;
  const MI_TO_KM = 1.609344;

  const valueInput = document.getElementById('value');
  const directionSelect = document.getElementById('direction');
  const convertBtn = document.getElementById('convert');
  const output = document.getElementById('output');

  function formatNumber(n) {
    // formats with up to 6 fractional digits and localized separators
    return Number(n).toLocaleString(undefined, {maximumFractionDigits: 6});
  }

  function showError(msg) {
    output.innerHTML = `<p class="error">${msg}</p>`;
  }

  function convert() {
    const raw = valueInput.value;
    if (raw === '' || isNaN(raw)) {
      showError('Please enter a valid number.');
      return;
    }
    const val = parseFloat(raw);
    let result, from, to;
    if (directionSelect.value === 'km_to_mi') {
      result = val * KM_TO_MI;
      from = 'km';
      to = 'mi';
    } else {
      result = val * MI_TO_KM;
      from = 'mi';
      to = 'km';
    }

    output.innerHTML = `<p class="result">${formatNumber(val)} ${from} = <strong>${formatNumber(result)}</strong> ${to}</p>`;
  }

  convertBtn.addEventListener('click', convert);

  // allow Enter to convert
  valueInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      convert();
    }
  });

  // live convert when switching direction if value exists
  directionSelect.addEventListener('change', () => {
    if (valueInput.value !== '') convert();
  });
});
