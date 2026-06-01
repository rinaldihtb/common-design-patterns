export default class Store {
    private name: string;
    private city: string;
    private country: string;
    private category: string;

    constructor(name: string, city: string, country: string, category: string) {
        this.name = name;
        this.city = city;
        this.country = country;
        this.category = category;
    }

    getName(): string {
        return this.name;
    }

    setName(name: string): this {
        this.name = name;
        return this;
    }

    getCity(): string {
        return this.city;
    }

    setCity(city: string): this {
        this.city = city;
        return this;
    }

    getCountry(): string {
        return this.country;
    }

    setCountry(country: string): this {
        this.country = country;
        return this;
    }

    getCategory(): string {
        return this.category;
    }

    setCategory(category: string): this {
        this.category = category;
        return this;
    }

    clone(): Store {
        return new Store(
            this.name,
            this.city,
            this.country,
            this.category,
        )
    }
}
