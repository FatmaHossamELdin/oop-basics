import { Book } from "./book.js";

export class Member {
  private static nextId: number = 1;

  public readonly id: number;
  public name: string;

  private borrowed: Book[] = [];
  static readonly MAX_BOOKS = 3;

  constructor(name: string) {
    this.id = Member.nextId;
    this.name = name;
    Member.nextId++;
  }

  borrowBook(book: Book): boolean {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error("Member cannot borrow more than 3 books");
    }

    if (!book.isAvailable) {
      return false;
    }

    book.markBorrowed();
    this.borrowed.push(book);

    return true;
  }

  returnBook(book: Book): boolean {
    const index = this.borrowed.indexOf(book);

    if (index === -1) {
      return false;
    }

    book.markReturned();
    this.borrowed.splice(index, 1);

    return true;
  }

  getborrowed(): Book[] {
    return [...this.borrowed];
  }

}
