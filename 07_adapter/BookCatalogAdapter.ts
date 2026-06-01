import Book from "./Book.ts";
import { type CatalogAdapter } from "./CatalogAdapter.ts";
export class BookCatalogAdapter implements CatalogAdapter {
    private book: Book;

    constructor(book: Book) {
        this.book = book
    }
    getCatalogTitle(): string {
        return `Book ${this.book.getTitle()} by ${this.book.getAuthor()}`
    }
}