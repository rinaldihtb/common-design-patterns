import { Category } from "./Category.ts";

export class CompositeCategory extends Category {
    private categories: Array<Category> = new Array<Category>

    constructor(name: string, categories: Array<Category>) {
        super(name)
        this.categories = categories
    }

    getCategories(): Array<Category> {
        return this.categories;
    }

    setCategories(categories: Array<Category>): void {
        this.categories = categories
    }
}