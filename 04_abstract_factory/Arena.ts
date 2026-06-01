export interface Arena {
    start(): void;
}


export class ArenaEasy implements Arena {
    start(): void {
        console.info("Start with easy Arena")
    }
}

export class ArenaMedium implements Arena {
    start(): void {
        console.info("Start with medium Arena")
    }
}

export class ArenaHard implements Arena {
    start(): void {
        console.info("Start with hard level")
    }
}