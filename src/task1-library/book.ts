import type { LibraryItem } from "./liberaryItem.js";

export class Book implements LibraryItem {
  readonly id: number;
  private _year: number = 0;

  private _isBorrowed: boolean = false;
  private static nextId: number = 1;
  constructor(
    public title: string,
    public author: string,
    year: number,
    public isbn?: string,
  ) {
    this.id = Book.nextId;
    this.year = year;
    Book.nextId++;
  }

  get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  set year(value: number) {
    const currentYear = new Date().getFullYear();

    if (value > currentYear || value < 1450) {
      throw new Error("Invalid publication year");
    }

    this._year = value;
  }
  get year(): number {
    return this._year;
  }
  markBorrowed(): void {
    if (this._isBorrowed) {
      throw new Error("Book is already borrowed");
    }

    this._isBorrowed = true;
  }

  markReturned(): void {
    if (!this._isBorrowed) {
      throw new Error("Book is not borrowed");
    }

    this._isBorrowed = false;
  }

  describe(): string {
    const status = this.isAvailable ? "available" : "borrowed";

    return `#${this.id} ${this.title} by ${this.author} (${this.year}) – ${status}`;
  }

  static getTotalBooks(): number {
    return Book.nextId - 1;
  }
}
