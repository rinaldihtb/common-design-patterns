
export class Address {
	private id: number;
	private street: string;
	private country: string;

	constructor(id: number, street: string, country: string) {
		this.id = id;
		this.street = street;
		this.country = country;
	}

	public getId(): number {
		return this.id;
	}

	public setId(id: number): void {
		this.id = id;
	}

	public getStreet(): string {
		return this.street;
	}

	public setStreet(street: string): void {
		this.street = street;
	}

	public getCountry(): string {
		return this.country;
	}

	public setCountry(country: string): void {
		this.country = country;
	}
}
