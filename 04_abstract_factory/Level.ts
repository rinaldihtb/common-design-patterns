export interface Level {
    start(): void;
}


export class LevelEasy implements Level {
    start(): void {
        console.info("Start with easy level")
    }
}

export class LevelMedium implements Level {
    start(): void {
        console.info("Start with medium level")
    }
}

export class LevelHard implements Level {
    start(): void {
        console.info("Start with hard level")
    }
}

