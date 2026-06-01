import { type Arena } from "./Arena.ts"
import { type GameFactory } from "./GameFactory.ts"
import { type Level } from "./Level.ts"

export class Game {
  level: Level
  arena: Arena

  constructor(gameFactory: GameFactory) {
    this.level = gameFactory.createLevel()
    this.arena = gameFactory.createArena()
  }

  start(): void {
    this.level.start()
    this.arena.start()
  }
}
