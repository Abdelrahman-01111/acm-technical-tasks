// Put calculations and summaries in this file.

export function calculateTotalIncome(transactions) {
  const sum= transactions.filter(t=> t.type=="income").reduce((a,c)=> a + c.amount,0);
  return sum;
}



export function calculateTotalExpenses(transactions) {
  // TODO: Use reduce() to sum expense transactions.
    const sum= transactions.filter(t=> t.type=="expense").reduce((a,c)=> a + c.amount,0);
  return sum;
}

export function calculateBalance(transactions) {
  return calculateTotalIncome(transactions)-calculateTotalExpenses(transactions);
}
