import { Account } from "./entities/Account.ts";
import { Address } from "./entities/Address.ts";
import { Customer } from "./entities/Customer.ts";
import { AccountFacade } from "./facade/AccountFacade.ts";
import { CustomerFacade } from "./facade/CustomerFacade.ts";
import { AccountRepository } from "./repositories/AccountRepository.ts";
import { AddressRepository } from "./repositories/AddressRepository.ts";
import { CustomerRepository } from "./repositories/CustomerRepository.ts";

/**  
 * Scenario-1
 * */
const address1 = new Address(1, 'Medan', "Indonesia")
const address2 = new Address(1, 'Jakarta', "Indonesia")
const customer1 = new Customer(1, "Hai", [address1, address2])
// const customerRepository = new CustomerRepository()
// const addressRepository = new AddressRepository()

// Normal Approach
// customerRepository.insert(customer1)
// addressRepository.insert(address1)
// addressRepository.insert(address2)

// Facade Approach
const customerFacade = CustomerFacade.save(customer1)



/**
 * Scenario-2
 * */
const account1 = new Account('1', 2000000n);
const account2 = new Account('2', 4000000n);


// Normal Approach
// account1.setBalance(account1.getBalance() - 1000000n);
// account2.setBalance(account2.getBalance() + 1000000n);
// const accountRepository = new AccountRepository();
// accountRepository.update(account1)
// accountRepository.update(account2)

// Facade Approach
AccountFacade.transfer(account1, account2, 1500000n);
console.info("Account 1 Balance : ", account1.getBalance())
console.info("Account 2 Balance : ", account2.getBalance())


/**
 * Scenario-3
 * Converting Object/Instance to JSON
 */

const customer3 = new Customer(3, "Hola", [address1, address2])
// Normal Approach
// const customerJson: Object = {
//     id: customer3.getId(),
//     name: customer3.getName(),
//     address: customer3.getAddresses().map((e: Address) => {
//         return {
//             id: e.getId(),
//             street: e.getStreet(),
//             country: e.getCountry()
//         }
//     }),
// }

// Facade Approach
const customerJson = CustomerFacade.toJson(customer3)

console.info(customerJson)



