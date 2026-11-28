const assert = require('node:assert/strict');
const test = require('node:test');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function item(hsn, price, qty) {
  return { hsn, price, qty, name: 'Test product', sku: 'TEST' };
}

function figures(result) {
  return [result.subtotal, result.discount, result.tax, result.total];
}

const cases = [
  {
    name: '#1001 mixed GST without a coupon',
    items: [item('0902', 140, 2), item('0713', 165, 2)],
    checkout: [610, 0, 66.90, 676.90]
  },
  {
    name: '#1002 SAVE10 before GST',
    items: [item('1006', 640, 1), item('1512', 190, 2)],
    coupon: 'SAVE10',
    checkout: [1020, 102, 45.90, 963.90]
  },
  {
    name: '#1004 SAVE10 discount cap',
    items: [item('1508', 1120, 2)],
    coupon: 'SAVE10',
    checkout: [2240, 150, 104.50, 2194.50]
  },
  {
    name: '#1008 all lines at 18% without a coupon',
    items: [item('0902', 140, 1), item('2106', 180, 2)],
    checkout: [500, 0, 90, 590]
  }
];

for (const order of cases) {
  test(order.name, () => {
    assert.deepEqual(figures(pricing.computeTotals(order.items, order.coupon)), order.checkout);
    assert.deepEqual(figures(invoice.computeInvoiceFigures(order)), order.checkout);
  });
}

test('matches checkout line rates, discounted GST and the printable total', () => {
  const order = {
    id: 91,
    coupon: 'SAVE10',
    items: [item('1006', 1120, 1), item('0405', 1120, 1)]
  };
  const checkout = pricing.computeTotals(order.items, order.coupon);
  order.total = checkout.total;

  const result = invoice.computeInvoiceFigures(order);
  assert.deepEqual(figures(result), [2240, 150, 177.65, 2267.65]);
  assert.deepEqual(
    result.rows.map(row => [row.gstPercent, row.lineTax]),
    [[5, 52.25], [12, 125.40]]
  );
  assert.equal(result.cgst, checkout.cgst);
  assert.equal(result.sgst, checkout.sgst);

  const html = invoice.render(order);
  assert.match(html, /Invoice Total<\/td><td class="r">₹2267\.65/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
