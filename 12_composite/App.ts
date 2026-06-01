import { Category } from "./Category.ts";
import { CompositeCategory } from "./CompositeCategory.ts";

const listCategories: Array<Category> = [
    new CompositeCategory('Fashion', [
        new Category("Shoes"),
        new Category("Dress")
    ]),
    new CompositeCategory('Computer', [
        new CompositeCategory("Accessories", [
            new Category("Mouse"),
            new Category("Keyboard")
        ]),
        new Category("CPU Unit"),
    ]),
    new CompositeCategory('Tools', [])
]

listCategories.forEach((item: Category) => {
    printCategory(item)
})

function printCategory(category: Category) {
    if (category instanceof CompositeCategory) {
        category.getCategories().forEach((item: Category) => {
            printCategory(item)
        })
    }
    console.info(category.getName())
}