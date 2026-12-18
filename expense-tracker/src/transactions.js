// Keep transaction-related operations in this file.

// Suggested transaction shape:
// {
//   id: 1,
//   type: "expense", // "income" or "expense"
//   description: "Groceries",
//   amount: 450,
//   category: "Food",
//   date: "2026-12-14"
// }

export function addTransaction(transactions, transaction) {
  
  transactions.push(transaction);
}

export function deleteTransaction(transactions, id) {
  const index = transactions.findIndex((transaction) => transaction.id === id);
  if (index !== -1) {
    transactions.splice(index, 1);
  }
}

export function searchTransactions(transactions, searchText) {
  return transactions.filter((transaction) => transaction.description.includes(searchText));
}

export function filterByCategory(transactions, category) {
  return transactions.filter((transaction) => transaction.category === category);
}
