
import fs from 'node:fs/promises';

const filePath = './data/transactions.json';

export async function loadTransactions() {
  try{
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error loading transactions:", error);
    return [];
  }
}




export async function saveTransactions(transactions) {
  const stringifiedTransactions = JSON.stringify(transactions, null, 2);
  await fs.writeFile(filePath, stringifiedTransactions, 'utf8');
}

