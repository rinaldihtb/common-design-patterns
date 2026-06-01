export class Account {
  private account_number: string;
  private balance: bigint;

  constructor(account_number: string, balance: bigint) {
    this.account_number = account_number;
    this.balance = balance;
  }

  public getAccountNumber(): string {
    return this.account_number;
  }

  public setAccountNumber(account_number: string): void {
    this.account_number = account_number;
  }

  public getBalance(): bigint {
    return this.balance;
  }

  public setBalance(balance: bigint): void {
    this.balance = balance;
  }
}
