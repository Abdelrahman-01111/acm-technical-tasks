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
  // TODO: Add a new transaction and return the updated array.
}

export function deleteTransaction(transactions, id) {
  // TODO: Return an array without the transaction matching id.
}

export function searchTransactions(transactions, searchText) {
  // TODO: Search descriptions (case-insensitively).
}

export function filterByCategory(transactions, category) {
  // TODO: Return transactions matching the category.
}
