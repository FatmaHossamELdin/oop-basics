import { BankAccount } from "./bankAccount.js";
import { InsufficientFundsError, InvalidAmountError } from "./bankErrors.js";

export class CurrentAccount extends BankAccount {
  public overdraftLimit: number;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    overdraftLimit: number = 5000,
  ) {
    super(owner, initialBalance, pin);
    this.overdraftLimit = overdraftLimit;
  }

  override withdraw(amount: number, pin: string): void {
    if (amount <= 0) {
      throw new InvalidAmountError(amount);
    }

    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN");
    }

    if (this.balance - amount < -this.overdraftLimit) {
      throw new InsufficientFundsError(amount,this.balance);
    }

    this.balance -= amount;

    this.log(`Withdrawn ${amount} EGP`);
  }
}
