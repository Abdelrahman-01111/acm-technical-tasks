import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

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

  while (isRunning) {
    await showMenu();
    const choice = (await rl.question("Choose an option: ")).trim();

    switch (choice) {
      case "1":
        console.log("TODO: Add a transaction");
        break;
      case "2":
        console.log("TODO: Display all transactions");
        break;
      case "3":
        console.log("TODO: Display income, expenses, and balance");
        break;
      case "4":
        console.log("TODO: Search transactions");
        break;
      case "5":
        console.log("TODO: Filter transactions by category");
        break;
      case "6":
        console.log("TODO: Delete a transaction");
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
