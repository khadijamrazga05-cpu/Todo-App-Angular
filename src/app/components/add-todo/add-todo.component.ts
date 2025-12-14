// src/app/components/add-todo/add-todo.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-todo.component.html',
  styleUrls: ['./add-todo.component.css']
})
export class AddTodoComponent {
  title: string = '';
  description: string = '';
  priority: 'low' | 'medium' | 'high' = 'medium';
  showForm: boolean = true;

  constructor(private todoService: TodoService) {}

  onSubmit(): void {
    if (this.title.trim()) {
      this.todoService.addTodo({
        title: this.title.trim(),
        description: this.description.trim(),
        completed: false,
        priority: this.priority
      });
      this.resetForm();
      // Petit feedback visuel
      this.showSuccessMessage();
    }
  }

  resetForm(): void {
    this.title = '';
    this.description = '';
    this.priority = 'medium';
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  showSuccessMessage(): void {
    // Animation de succès (optionnel)
  }
}