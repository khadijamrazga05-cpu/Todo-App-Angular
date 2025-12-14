// src/app/services/todo.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Tâche d\'exemple',
      description: 'Ceci est une tâche de test',
      completed: false,
      createdAt: new Date(),
      priority: 'high'
    }
  ];

  private todosSubject = new BehaviorSubject<Todo[]>(this.todos);
  public todos$: Observable<Todo[]> = this.todosSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  getTodos(): Observable<Todo[]> {
    return this.todos$;
  }

  addTodo(todo: Omit<Todo, 'id' | 'createdAt'>): void {
    const newTodo: Todo = {
      ...todo,
      id: Date.now(),
      createdAt: new Date()
    };
    this.todos.push(newTodo);
    this.updateTodos();
  }

  updateTodo(id: number, updates: Partial<Todo>): void {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos[index] = { ...this.todos[index], ...updates };
      this.updateTodos();
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.updateTodos();
  }

  toggleComplete(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.updateTodos();
    }
  }

  private updateTodos(): void {
    this.todosSubject.next(this.todos);
    this.saveToLocalStorage();
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  private loadFromLocalStorage(): void {
    const stored = localStorage.getItem('todos');
    if (stored) {
      this.todos = JSON.parse(stored);
      this.todosSubject.next(this.todos);
    }
  }
}