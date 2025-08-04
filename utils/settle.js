// utils/settle.js

export function summarizeByCurrency(bills) {
  const result = {};
  const people = new Set();

  bills.forEach((bill) => {
    const {
      amount,
      currency = 'USD',
      payer,
      participants = []
    } = bill;

    if (!currency || !payer || !amount || participants.length === 0) return;

    people.add(payer);
    participants.forEach(p => people.add(p));

    if (!result[currency]) {
      result[currency] = {};
    }

    const share = amount / participants.length;

    if (!result[currency][payer]) {
      result[currency][payer] = { paid: 0, share: 0 };
    }
    result[currency][payer].paid += amount;

    participants.forEach(p => {
      if (!result[currency][p]) {
        result[currency][p] = { paid: 0, share: 0 };
      }
      result[currency][p].share += share;
    });
  });

  // Format into array
  const final = {};
  for (const cur in result) {
    final[cur] = Object.entries(result[cur]).map(([name, { paid, share }]) => {
      const balance = paid - share;
      let message = `${name} 无需结算`;
      if (balance > 0) message = `${name} 应收 ${balance.toFixed(2)} ${cur}`;
      if (balance < 0) message = `${name} 应付 ${(-balance).toFixed(2)} ${cur}`;
      return { name, paid, share, balance, message };
    });
  }

  return final;
}