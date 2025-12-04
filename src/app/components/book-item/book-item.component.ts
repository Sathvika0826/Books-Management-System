import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Book } from '../../models/book.model';

@Component({
    selector: 'app-book-item',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './book-item.component.html',
    styleUrls: ['./book-item.component.scss']
})
export class BookItemComponent {
    @Input() book!: Book;
    @Output() selectBook = new EventEmitter<number>();
    @Output() delete = new EventEmitter<number>();

    constructor(private router: Router) { }

    onView() {
        this.router.navigate(['/books', this.book.id]);
    }

    onEdit() {
        this.router.navigate(['/edit-book', this.book.id]);
    }

    onDelete() {
        this.delete.emit(this.book.id);
    }
}
