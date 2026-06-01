import { type Arena, ArenaEasy, ArenaHard, ArenaMedium } from "./Arena.ts";
import { type Level, LevelEasy, LevelHard, LevelMedium } from "./Level.ts";

export interface GameFactory {
    createLevel(): Level,
    createArena(): Arena,
}

export class GameFactoryEasy implements GameFactory {   
    createLevel(): Level {
        return new LevelEasy();
    }
    createArena(): Arena {
        return new ArenaEasy();
    }
}

export class GameFactoryMedium implements GameFactory {
    createLevel(): Level {
        return new LevelMedium();
    }
    createArena(): Arena {
        return new ArenaMedium();
    }
}

export class GameFactoryHard implements GameFactory {
    createLevel(): Level {
        return new LevelHard();
    }
    createArena(): Arena {
        return new ArenaHard();
    }
}