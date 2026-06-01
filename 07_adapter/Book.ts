export default class Book {
  private title: string;
  private author: string;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public setTitle(title: string): void {
    this.title = title;
  }

  public getTitle(): string {
    return this.title;
  }

  public setAuthor(author: string): void {
    this.author = author;
  }

  public getAuthor(): string {
    return this.author;
  }
}
