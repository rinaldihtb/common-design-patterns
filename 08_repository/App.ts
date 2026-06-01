import { DatabasePool } from "../06_object_pool/DatabaseHelper.ts";
import { Product } from "./Product.ts";
import { ProductRepository } from "./ProductRepository.ts";

const product1 = new Product()
product1.setId(1)
product1.setName("Phone 1")
product1.setPrice(250000)


const productRepo = new ProductRepository()
productRepo.insert(product1)
productRepo.update(product1)
productRepo.delete(product1)
productRepo.getList()