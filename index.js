// Basic behavior:
// - Only one option active at a time (radio-like).
// - When option 2 selected, expanded selects show; others hide.
// - Total updated from data-price attribute of selected option.
// - Keep keyboard accessibility by using label click and radio inputs.

document.addEventListener('DOMContentLoaded', () => {
  const options = Array.from(document.querySelectorAll('.option'));
  const totalEl = document.getElementById('total');

  function setActive(optionEl) {
    options.forEach(o => {
      o.classList.remove('active');
      if(o.classList.contains('option--active')) {
        o.classList.remove('option--active'); // remove initial class if we toggle
      }
      // hide expanded content
      const exp = o.querySelector('.expanded');
      if (exp) exp.setAttribute('aria-hidden', 'true');
    });

    optionEl.classList.add('active');
    // show expanded if present
    const expanded = optionEl.querySelector('.expanded');
    if(expanded) expanded.setAttribute('aria-hidden', 'false');

    // Update total from data-price
    const price = optionEl.getAttribute('data-price');
    if (price) {
      totalEl.textContent = `$${parseFloat(price).toFixed(2)}.00 USD`;
    }
  }

  // attach click on the whole article (but respect native input)
  options.forEach(opt => {
    opt.addEventListener('click', e => {
      // If clicked on a control that's inside (like select), don't toggle wrongly
      const tag = e.target.tagName.toLowerCase();
      if (tag === 'select' || tag === 'option') return;
      // set the radio checked
      const radio = opt.querySelector('.option__radio');
      if (radio) radio.checked = true;
      setActive(opt);
    });

    // also toggle when radio changed (keyboard)
    const radio = opt.querySelector('.option__radio');
    if (radio) {
      radio.addEventListener('change', () => setActive(opt));
    }
  });

  // initialize — find the checked or fallback to second option (as in example total=18)
  const init = options.find(o => o.querySelector('input[type="radio"]')?.checked) || options[1] || options[0];
  if (init) setActive(init);
});
