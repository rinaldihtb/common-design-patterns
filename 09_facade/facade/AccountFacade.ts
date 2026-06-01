import { Account } from "../entities/Account.ts";
import { AccountRepository } from "../repositories/AccountRepository.ts";

export class AccountFacade {
    private static accountRepository: AccountRepository = new AccountRepository()
    static transfer(accountFrom: Account, accountTo: Account, amount: bigint): void {
        accountFrom.setBalance(accountFrom.getBalance() - amount);
        accountTo.setBalance(accountTo.getBalance() + amount);

        this.accountRepository.update(accountFrom);
        this.accountRepository.update(accountTo);
    }
}