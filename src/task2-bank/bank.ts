import { BankAccount } from "./bankAccount.js";
import { InsufficientFundsError } from "./bankErrors.js";
import { CurrentAccount } from "./currentAccount.js";
import { SavingsAccount } from "./savingAccount.js";

export class Bank {
  private accounts: BankAccount[] = [];

  openAccount(account: BankAccount): void {
    this.accounts.push(account);

    let accountType: string;

    if (account instanceof SavingsAccount) {
      accountType = "Savings Account";
    } else if (account instanceof CurrentAccount) {
      accountType = "Current Account";
    } else {
      accountType = "Bank Account";
    }

    console.log(
      `Opened ${account.accountNumber} for ${account.owner} (${accountType} , ${account.getCurrentBalance().toLocaleString()} EGP)`,
    );
  }

  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const fromAccount = this.accounts.find(
      (account) => account.accountNumber === fromNo,
    );

    const toAccount = this.accounts.find(
      (account) => account.accountNumber === toNo,
    );

    if (!fromAccount || !toAccount) {
      throw new Error("Account not found");
    }

    fromAccount.withdraw(amount, pin);
    toAccount.deposit(amount);

    console.log(`Transfer ${amount} EGP ${fromNo} -> ${toNo}: done`);
  }

  getTotalDeposits(): number {
    return this.accounts.reduce(
      (total, account) => total + account.getCurrentBalance(),
      0,
    );
  }
}
