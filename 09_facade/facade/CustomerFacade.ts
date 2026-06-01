import { Address } from "../entities/Address.ts";
import { Customer } from "../entities/Customer.ts";
import { AddressRepository } from "./../repositories/AddressRepository.ts";
import { CustomerRepository } from "./../repositories/CustomerRepository.ts";

export class CustomerFacade {
    private static customerRepository = new CustomerRepository()
    private static addressRepository = new AddressRepository()

    static save(customer: Customer): void {
        this.customerRepository.insert(customer)

        customer.getAddresses().forEach((address: Address) => {
            this.addressRepository.insert(address)
        })
    }

    static toJson(customer: Customer): Object {
        return {
            id: customer.getId(),
            name: customer.getName(),
            address: customer.getAddresses().map((e: Address) => {
                return {
                    id: e.getId(),
                    street: e.getStreet(),
                    country: e.getCountry()
                }
            }),
        }
    }
}