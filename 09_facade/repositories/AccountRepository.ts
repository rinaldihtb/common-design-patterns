import { DatabasePool } from "../../06_object_pool/DatabaseHelper.ts";
import { Account } from "../entities/Account.ts";

export class AccountRepository {
    insert(account: Account): void {
        DatabasePool.getConnection().sql("Insert ...");
        console.log(`Inserted account ${account.getAccountNumber()}`)
    }

    update(account: Account): void {
        DatabasePool.getConnection().sql("Update ...");
        console.log(`Updated account ${account.getAccountNumber()}`)
    }

    delete(account: Account): void {
        DatabasePool.getConnection().sql("Delete ...");
        console.log(`Deleted account with id ${account.getAccountNumber()}`)
    }

    getList(): void {
        DatabasePool.getConnection().sql("Select * ...");
        console.log('Returning product list')
    }
}
