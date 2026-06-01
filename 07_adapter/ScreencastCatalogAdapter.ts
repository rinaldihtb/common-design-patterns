import { Screencast } from "./Screencast.ts";
import { type CatalogAdapter } from "./CatalogAdapter.ts";
export class ScreencastCatalogAdapter implements CatalogAdapter {
    private screencast: Screencast;

    constructor(Screencast: Screencast) {
        this.screencast = Screencast
    }
    getCatalogTitle(): string {
        return `Screencast ${this.screencast.getTitle()} by ${this.screencast.getAuthor()}`
    }
}