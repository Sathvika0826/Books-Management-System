import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { BookItemComponent } from '../book-item/book-item.component';

@Component({
    selector: 'app-book-list',
    standalone: true,
    imports: [CommonModule, RouterModule, BookItemComponent],
    templateUrl: './book-list.component.html',
    styleUrls: ['./book-list.component.scss']
})
export class BookListComponent implements OnInit {
    books: Book[] = [];

    constructor(private bookService: BookService, private router: Router) { }

    ngOnInit(): void {
        this.loadBooks();
    }

    onDeleteBook(id: number) {
        this.bookService.deleteBook(id);
        this.loadBooks();
    }

    private loadBooks() {
        this.bookService.getBooks().subscribe(books => {
            this.books = books;
        });
    }
}
