import Customer from "./Customer";

export class CustomerBuilder {
    private id!: number;
    private firstname!: string;
    private lastname!: string;
    private email!: string;
    private phone!: string;
    private address!: string;
    private age!: number;

    setId(id: number): CustomerBuilder {
        this.id = id;
        return this;
    }

    setFirstname(firstname: string): CustomerBuilder {
        this.firstname = firstname;
        return this;
    }

    setLastname(lastname: string): CustomerBuilder {
        this.lastname = lastname;
        return this;
    }

    setEmail(email: string): CustomerBuilder {
        this.email = email;
        return this;
    }

    setPhone(phone: string): CustomerBuilder {
        this.phone = phone;
        return this;
    }

    setAddress(address: string): CustomerBuilder {
        this.address = address;
        return this;
    }

    setAge(age: number): CustomerBuilder {
        this.age = age;
        return this;
    }

    public build(): Customer {
        return new Customer(
            this.id,
            this.firstname,
            this.lastname,
            this.email,
            this.phone,
            this.address,
            this.age,
        )
    }
}
