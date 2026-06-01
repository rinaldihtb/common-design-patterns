import Book from "./Book.ts"
import { BookCatalogAdapter } from "./BookCatalogAdapter.ts"
import { type CatalogAdapter } from "./CatalogAdapter.ts"
import { Screencast } from "./Screencast.ts"
import { ScreencastCatalogAdapter } from "./ScreencastCatalogAdapter.ts"

export class AdapterApp {

    static main(): void {
        const list: Array<CatalogAdapter> = new Array<CatalogAdapter>()
        list.push(new BookCatalogAdapter(new Book("Java Programming", "Somebody")))
        list.push(new BookCatalogAdapter(new Book("Typescript Programming", "Anata")))
        list.push(new BookCatalogAdapter(new Book("Python Programming", "Bro")))

        list.push(new ScreencastCatalogAdapter(new Screencast("Java Programming", "Somebody", 100n)))
        list.push(new ScreencastCatalogAdapter(new Screencast("Typescript Programming", "Anata", 50n)))
        list.push(new ScreencastCatalogAdapter(new Screencast("Python Programming", "Bro", 100n)))

        // Not efficient, how if we have 1000 class, that is not possible
        list.forEach((item) => {
            console.info(item.getCatalogTitle())
        })
    }
}

AdapterApp.main()