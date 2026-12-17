
import { InsufficientFundsError, InvalidAmountError } from "./bankErrors.js";

export class BankAccount {
    private static nextAccountNumber: number = 1001;

    public readonly accountNumber: string;
    protected balance: number;
    public owner: string;

    #pin: string;

    private transactions: string[] = [];

    constructor(owner: string, initialBalance: number, pin: string) {
        this.accountNumber = "EG-" + BankAccount.nextAccountNumber++;
        this.owner = owner;
        this.balance = initialBalance;
        this.#pin = pin;
    }

    verifyPin(pin: string): boolean {
        return this.#pin === pin;
    }

    get history(): readonly string[] {
        return this.transactions;
    }

    deposit(amount: number): void {
        if (amount <= 0) {
            throw new InvalidAmountError(amount);
        }

        this.balance += amount;
        this.log(`Deposited ${amount} EGP`);
    }
    getCurrentBalance(): number {
    return this.balance;
}

    withdraw(amount: number, pin: string): void {
        if (amount <= 0) {
            throw new InvalidAmountError(amount);
        }

        if (!this.verifyPin(pin)) {
            throw new Error("Invalid PIN");
        }

        if (this.balance < amount) {
            throw new InsufficientFundsError(amount, this.balance);
        }

        this.balance -= amount;
        this.log(`Withdrawn ${amount} EGP`);
    }

    protected log(message: string): void {
        this.transactions.push(message);
    }
}