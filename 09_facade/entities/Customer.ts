import { Address } from "./Address.ts";

export class Customer {
  private id: number;
  private name: string;
  private addresses: Address[];

  constructor(id: number, name: string, addresses: Address[] = []) {
    this.id = id;
    this.name = name;
    this.addresses = addresses;
  }

  public getId(): number {
    return this.id;
  }

  public setId(id: number): void {
    this.id = id;
  }

  public getName(): string {
    return this.name;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public getAddresses(): Address[] {
    return this.addresses;
  }

  public setAddresses(addresses: Address[]): void {
    this.addresses = addresses;
  }
}
