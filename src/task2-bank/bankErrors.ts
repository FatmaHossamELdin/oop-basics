
export class InsufficientFundsError extends Error {
    constructor(needed: number, available: number) {
        super(`Insufficient funds: needed ${needed}, available ${available}`);
        this.name = "InsufficientFundsError";
    }
}

export class InvalidAmountError extends Error {
    constructor(amount: number) {
        super(`Invalid amount: ${amount}. Amount must be greater than zero.`);
        this.name = "InvalidAmountError";
    }
}