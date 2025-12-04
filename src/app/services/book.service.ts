import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Book } from '../models/book.model';

@Injectable({
    providedIn: 'root'
})
export class BookService {
    private books: Book[] = [];
    private booksUrl = '/books.json';
    private dataLoaded = false;

    constructor(private http: HttpClient) { }

    getBooks(): Observable<Book[]> {
        if (this.dataLoaded) {
            return of(this.books);
        }
        return this.http.get<Book[]>(this.booksUrl).pipe(
            tap(books => {
                this.books = books;
                this.dataLoaded = true;
            })
        );
    }

    getBook(id: number): Observable<Book | undefined> {
        const book = this.books.find(b => b.id === id);
        if (book) {
            return of(book);
        }
        return this.getBooks().pipe(
            map(books => books.find(b => b.id === id))
        );
    }

    addBook(book: Book): void {
        if (!book.id) {
            book.id = this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) + 1 : 1;
        }
        this.books.push(book);
    }

    updateBook(book: Book): void {
        const index = this.books.findIndex(b => b.id === book.id);
        if (index !== -1) {
            this.books[index] = book;
        }
    }

    deleteBook(id: number): void {
        this.books = this.books.filter(b => b.id !== id);
    }
}
