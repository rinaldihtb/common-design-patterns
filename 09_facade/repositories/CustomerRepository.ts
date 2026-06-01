import { DatabasePool } from "../../06_object_pool/DatabaseHelper.ts";
import { Customer } from "../entities/Customer.ts";

export class CustomerRepository {
    insert(customer: Customer): void {
        DatabasePool.getConnection().sql("Insert ...");
        console.log(`Inserted customer ${customer.getId()}`)
    }

    update(customer: Customer): void {
        DatabasePool.getConnection().sql("Update ...");
        console.log(`Updated customer ${customer.getId()}`)
    }

    delete(customer: Customer): void {
        DatabasePool.getConnection().sql("Delete ...");
        console.log(`Deleted customer with id ${customer.getId()}`)
    }

    getList(): void {
        DatabasePool.getConnection().sql("Select * ...");
        console.log('Returning product list')
    }
}
