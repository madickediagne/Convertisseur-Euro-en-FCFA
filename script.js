(function(){
  'use strict';

  const RATE = 655.957; // 1 EUR = 655.957 XOF (taux fixe)

  const form = document.getElementById('converter-form');
  const direction = document.getElementById('direction');
  const amountInput = document.getElementById('amount');
  const amountLabel = document.getElementById('amount-label');
  const resultEl = document.getElementById('result');

  if (!form || !direction || !amountInput || !amountLabel || !resultEl) return;

  const fmtXOF = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 2 });
  const fmtEUR = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 });

  function parseLocaleNumber(value){
    if (typeof value !== 'string') return NaN;
    const normalized = value.replace(/\s/g, '').replace(',', '.');
    return Number.parseFloat(normalized);
  }

  function eurToXof(eur){ return eur * RATE; }
  function xofToEur(xof){ return xof / RATE; }

  function showMessage(msg){
    resultEl.textContent = msg;
  }

  function updateUIForDirection(){
    const dir = direction.value;
    if (dir === 'eur-xof'){
      amountLabel.textContent = 'Montant en Euro (€)';
      amountInput.placeholder = 'Entrez un montant en €';
    } else {
      amountLabel.textContent = 'Montant en Franc CFA (XOF)';
      amountInput.placeholder = 'Entrez un montant en XOF';
    }
    // Réinitialiser le résultat lorsqu'on change la direction
    showMessage('');
  }

  direction.addEventListener('change', updateUIForDirection);
  updateUIForDirection();

  form.addEventListener('submit', function(ev){
    ev.preventDefault();

    const raw = amountInput.value;
    const val = parseLocaleNumber(raw);

    if (Number.isNaN(val)){
      showMessage('Veuillez entrer un nombre valide.');
      return;
    }
    if (val < 0){
      showMessage('Le montant ne peut pas être négatif.');
      return;
    }

    let out = '';
    if (direction.value === 'eur-xof'){
      const xof = eurToXof(val);
      out = `${fmtEUR.format(val)} = ${fmtXOF.format(xof)}`;
    } else {
      const eur = xofToEur(val);
      out = `${fmtXOF.format(val)} = ${fmtEUR.format(eur)}`;
    }
    showMessage(out);
  });
})();
