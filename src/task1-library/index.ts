import { Book } from "./book.js";
import { Member } from "./member.js";
import { Library } from "./liberary.js";

const library = new Library();
const book1 = new Book("Clean Code", "Robert Martin", 2008);
const book2 = new Book("JavaScript Basics", "John Smith", 2020);
const book3 = new Book("The Pragmatic Programmer", "David Thomas", 1999);
const book4 = new Book("You Don't Know JS", "Kyle Simpson", 2015);
const member1 = new Member("fatma");
const member2 = new Member("Ahmed");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);

library.addMember(member1);
library.addMember(member2);
try {
  library.borrowBook(member1.id, book1.id)
    ? console.log(`${member1.name} borrowed "${book1.title}"`)
    : null;
  library.borrowBook(member1.id, book2.id)
    ? console.log(`${member1.name} borrowed "${book2.title}"`)
    : null;
  library.borrowBook(member1.id, book3.id)
    ? console.log(`${member1.name} borrowed "${book3.title}"`)
    : null;
  library.borrowBook(member1.id, book4.id)
    ? console.log(`${member1.name} borrowed "${book4.title}"`)
    : null;
} catch (error) {
  if (error instanceof Error) {
    console.log("Error:", error.message);
  }
}

library.returnBook(member1.id, book2.id)
  ? console.log(`${member1.name} returned "${book2.title}"`)
  : null;
console.log("Available books:", library.getAvailableBooks().length);
console.log("Total books:", library.getTotalBooks());
