const $ = id => document.getElementById(id);
const money = v => v.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});

function calc() {
  const P = parseFloat($('amt').value.replace(/,/g, '')), apr = parseFloat($('rate').value.replace(',', '.')), yrs = parseFloat($('yrs').value);
  if (!(P > 0) || !(apr >= 0) || !(yrs > 0)) {
    $('pay').textContent = '-'; $('sum').textContent = 'Enter an amount above 0, a rate of 0 or more, and a term in years.';
    $('sum').className = 'status bad'; $('rows').replaceChildren(); return;
  }
  $('sum').className = 'status';
  const n = Math.round(yrs * 12), r = apr / 1200;
  const pay = r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
  $('pay').textContent = money(pay);
  $('sum').textContent = 'Total paid ' + money(pay * n) + '. Total interest ' + money(pay * n - P) + ' over ' + n + ' months.';
  let bal = P; const rows = [];
  for (let m = 1; m <= Math.min(12, n); m++) {
    const i = bal * r, pr = pay - i; bal = Math.max(0, bal - pr);
    const tr = document.createElement('tr');
    [m, money(i), money(pr), money(bal)].forEach(t => { const td = document.createElement('td'); td.textContent = t; tr.append(td); });
    rows.push(tr);
  }
  $('rows').replaceChildren(...rows);
}
['amt', 'rate', 'yrs'].forEach(id => $(id).oninput = calc);
calc();
