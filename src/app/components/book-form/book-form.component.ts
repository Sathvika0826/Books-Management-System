import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
    selector: 'app-book-form',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './book-form.component.html',
    styleUrls: ['./book-form.component.scss']
})
export class BookFormComponent implements OnInit {
    book: Book = {
        id: 0,
        title: '',
        author: '',
        publishedDate: '',
        description: ''
    };
    isEditMode = false;

    constructor(
        private bookService: BookService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.bookService.getBook(+id).subscribe(book => {
                if (book) {
                    this.book = { ...book }; // Clone to avoid direct mutation
                }
            });
        }
    }

    onSubmit() {
        if (this.book.title && this.book.author) {
            if (this.isEditMode) {
                this.bookService.updateBook(this.book);
            } else {
                this.bookService.addBook(this.book);
            }
            this.router.navigate(['/books']);
        }
    }
}
