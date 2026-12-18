import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { addTransaction, deleteTransaction, searchTransactions, filterByCategory } from "./transactions.js";
import { calculateTotalIncome, calculateTotalExpenses, calculateBalance } from "./statistics.js";
import { loadTransactions, saveTransactions } from "./storage.js";
const rl = createInterface({ input, output });

async function showMenu() {
  console.log(`
===============================
       EXPENSE TRACKER
===============================
1. Add transaction
2. View all transactions
3. View balance and statistics
4. Search transactions
5. Filter by category
6. Delete transaction
0. Exit
`);
}

async function main() {
  let isRunning = true;
  const transactions = await loadTransactions() || [];
  
  while (isRunning) {
    await showMenu();
    const choice = (await rl.question("Choose an option: ")).trim();

    switch (choice) {
      case "1":
        let type = await rl.question("Enter transaction type (income/expense): ");
        while (type !== "income" && type !== "expense") {
          console.log("Invalid type. Please enter 'income' or 'expense'.");
          type = await rl.question("Enter transaction type (income/expense): ");
        }
        const description = await rl.question("Enter description: ");
        const amount = parseFloat(await rl.question("Enter amount: "));
        const category = await rl.question("Enter category: ");
        const date = await rl.question("Enter date (YYYY-MM-DD): ");
        const transaction = {
          id: Date.now(),
          type,
          description,
          amount,
          category,
          date,
        };

        addTransaction(transactions, transaction);
        await saveTransactions(transactions);

        console.log("Transaction added:", transaction);
        break;
      case "2":
        console.log("All transactions:", transactions);
        break;
      case "3":
        const totalIncome = calculateTotalIncome(transactions);
        const totalExpenses = calculateTotalExpenses(transactions);
        const balance = calculateBalance(transactions);
        console.log(`Total Income: ${totalIncome}`);
        console.log(`Total Expenses: ${totalExpenses}`);
        console.log(`Balance: ${balance}`);
        break;
      case "4":
        const searchTerm = await rl.question("search: ");
        const searchResults = searchTransactions(transactions, searchTerm);
        console.log("Search results:", searchResults);
        break;
      case "5":
        const cat = await rl.question("Enter category to filter: ");
        const filteredTransactions = filterByCategory(transactions, cat);
        console.log(`Transactions in category "${cat}":`, filteredTransactions);
        break;
      case "6":
        const idToDelete = parseInt(await rl.question("Enter transaction ID to delete: "));
        deleteTransaction(transactions, idToDelete);
        await saveTransactions(transactions);
        console.log(`Transaction with ID ${idToDelete} deleted.`);
        console.log("Updated transactions:", transactions);
        break;
      case "0":
        isRunning = false;
        console.log("Goodbye!");
        break;
      default:
        console.log("Invalid option. Please choose 0–6.");
    }
  }

  rl.close();
}

main().catch((error) => {
  console.error("Application error:", error);
  rl.close();
  process.exitCode = 1;
});
