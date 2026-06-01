import { DatabasePool } from "../../06_object_pool/DatabaseHelper.ts";
import { Address } from "../entities/Address.ts";

export class AddressRepository {
    insert(address: Address): void {
        DatabasePool.getConnection().sql("Insert ...");
        console.log(`Inserted address ${address.getId()}`)
    }

    update(address: Address): void {
        DatabasePool.getConnection().sql("Update ...");
        console.log(`Updated address ${address.getId()}`)
    }

    delete(address: Address): void {
        DatabasePool.getConnection().sql("Delete ...");
        console.log(`Deleted address with id ${address.getId()}`)
    }

    getList(): void {
        DatabasePool.getConnection().sql("Select * ...");
        console.log('Returning product list')
    }
}
