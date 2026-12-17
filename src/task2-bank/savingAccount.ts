
import { BankAccount } from "./bankAccount.js";
import { InsufficientFundsError } from "./bankErrors.js";

export class SavingsAccount extends BankAccount {
    public interestRate: number;

    private withdrawalsThisMonth: number = 0;

    constructor(
        owner: string,
        initialBalance: number,
        pin: string,
        interestRate: number
    ) {
        super(owner, initialBalance, pin);
        this.interestRate = interestRate;
    }

    addMonthlyInterest(): void {
        const interest = this.balance * this.interestRate / 12;

        this.balance += interest;

        this.log(`Monthly interest added: ${interest} EGP`);
    }

    override withdraw(amount: number, pin: string): void {
        if (this.withdrawalsThisMonth >= 3) {
            throw new Error("Maximum 3 withdrawals per month reached");
        }

        super.withdraw(amount, pin);

        this.withdrawalsThisMonth++;
    }
}