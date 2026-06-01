export class Screencast {
    private title: string;
    private author: string;
    private duration: BigInt;

    constructor(title: string, author: string, duration: BigInt) {
        this.title = title;
        this.author = author;
        this.duration = duration;
    }

    setTitle(title: string): void {
        this.title = title;
    }

    getTitle(): string {
        return this.title;
    }

    setAuthor(author: string): void {
        this.author = author;
    }

    getAuthor(): string {
        return this.author;
    }

    setDuration(duration: BigInt): void {
        this.duration = duration;
    }

    getDuration(): BigInt {
        return this.duration;
    }
}
