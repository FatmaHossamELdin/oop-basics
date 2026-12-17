
import { Book } from "./book.js";
import { Member } from "./member.js";

export class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    addMember(member: Member): void {
        this.members.push(member);
    }

    findBook(bookId: number): Book | undefined {
        return this.books.find(book => book.id === bookId);
    }

    findMember(memberId: number): Member | undefined {
        return this.members.find(member => member.id === memberId);
    }

    borrowBook(memberId: number, bookId: number): boolean {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);

        if (!member || !book) {
            return false;
        }

        return member.borrowBook(book);
    }

    returnBook(memberId: number, bookId: number): boolean {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);

        if (!member || !book) {
            return false;
        }

        return member.returnBook(book);
    }

    getTotalBooks(): number{
        return this.books.length;
    }

   

    getAvailableBooks(): Book[] {
        return this.books.filter(book => book.isAvailable);
    }
}