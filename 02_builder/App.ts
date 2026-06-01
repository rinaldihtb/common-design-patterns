import Customer from "./Customer"
import { CustomerBuilder } from "./CustomerBuilder"

const customer1 = new Customer(1, "FirstName", "LastName", "email@email.com", "23123123", "Indonesia", 25)
const customer2 = (new CustomerBuilder())
    .setFirstname("FirstName")
    .setLastname("LastName")
    .setId(1)
    .setEmail("email@email.com")
    .setPhone("asd")
    .setAddress("asd")
    .build();

console.log(customer2)