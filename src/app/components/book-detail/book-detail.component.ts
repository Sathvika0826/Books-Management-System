import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
    selector: 'app-book-detail',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './book-detail.component.html',
    styleUrls: ['./book-detail.component.scss']
})
export class BookDetailComponent implements OnInit {
    book: Book | undefined;

    constructor(
        private route: ActivatedRoute,
        private bookService: BookService
    ) { }

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        if (id) {
            this.bookService.getBook(id).subscribe(book => {
                this.book = book;
            });
        }
    }
}
