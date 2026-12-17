import { Bank } from "./bank.js";
import { SavingsAccount } from "./savingAccount.js";
import { CurrentAccount } from "./currentAccount.js";
import { InsufficientFundsError, InvalidAmountError } from "./bankErrors.js";

const bank = new Bank();

const sara = new SavingsAccount("Sara", 10000, "1234", 0.12);

const omar = new CurrentAccount("Omar", 2000, "4321", 5000);

bank.openAccount(sara);
bank.openAccount(omar);

try {
  bank.transfer(sara.accountNumber, omar.accountNumber, 1500, "1234");

  omar.withdraw(6000, "4321");

  console.log(
    `Omar withdrew 6,000 EGP -> balance ${omar.getCurrentBalance().toLocaleString()} EGP`,
  );
  omar.withdraw(4000, "4321");
} catch (error) {
  if (error instanceof InsufficientFundsError) {
    console.log("InsufficientFunds:", error.message);
  } else if (error instanceof InvalidAmountError) {
    console.log("InvalidAmount:", error.message);
  } else {
    console.log("Error:", error);
  }
}
sara.addMonthlyInterest();

console.log(
  `Sara monthly interest added: ${sara.getCurrentBalance() - 8500} EGP`,
);
