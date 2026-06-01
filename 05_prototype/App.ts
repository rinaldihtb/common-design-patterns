import Store from "./Store.ts";

const store1 = new Store('A', 'Jakarta', 'Indonesia', 'Gadget')
const store2 = new Store('B', 'Jakarta', 'Indonesia', 'Car')
const store3 = store1.clone().setName("Z");

console.log(store1)
console.log(store2)
console.log(store3)
console.log(store1 === store3)