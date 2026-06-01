import { DatabasePool } from "../06_object_pool/DatabaseHelper.ts";
import { Product } from "./Product.ts"

export class ProductRepository {
    insert(product: Product): void {
        DatabasePool.getConnection().sql("Insert ...");
        console.log(`Inserted product ${product.getId()}`)
    }

    update(product: Product): void {
        DatabasePool.getConnection().sql("Update ...");
        console.log(`Updated product ${product.getId()}`)
    }

    delete(product: Product): void {
        DatabasePool.getConnection().sql("Delete ...");
        console.log(`Deleted product with id ${product.getId()}`)
    }

    getList(): void {
        DatabasePool.getConnection().sql("Select * ...");
        console.log('Returning product list')
    }
}
