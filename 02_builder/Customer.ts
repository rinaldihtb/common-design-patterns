export default class Customer {
    private id: number;
    private firstname: string;
    private lastname: string;
    private email: string;
    private phone: string;
    private address: string;
    private age: number;

    constructor(
        id: number,
        firstname: string,
        lastname: string,
        email: string,
        phone: string,
        address: string,
        age: number
    ) {
        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.age = age;
    }

    getId(): number {
        return this.id;
    }

    getFirstname(): string {
        return this.firstname;
    }

    getLastname(): string {
        return this.lastname;
    }

    getName(): string {
        return `${this.firstname} ${this.lastname}`;
    }

    getEmail(): string {
        return this.email;
    }

    getPhone(): string {
        return this.phone;
    }
}
